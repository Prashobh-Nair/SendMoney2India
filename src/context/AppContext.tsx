import React, { createContext, useContext, useState, useEffect } from 'react';
import { CurrencyCode, TransferType, RegisteredUser } from '../types';
import { CURRENCIES } from '../data/currencies';
import { PROVIDERS } from '../data/providers';

export type SortOption = 'best_value' | 'lowest_fee' | 'fastest' | 'rating';

export interface UserProfile extends RegisteredUser {}

const INITIAL_USERS: RegisteredUser[] = [
  {
    id: 'usr-admin',
    name: 'Prashobh Manoj',
    email: 'admin@sendmoney2india.com',
    phone: '+1 (415) 890-1234',
    country: 'United States (USD)',
    authMethod: 'Email',
    role: 'admin',
    joinedDate: 'Aug 1, 2026',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PrashobhManoj',
    rateAlertsCount: 3,
  },
  {
    id: 'usr-google-1',
    name: 'Vikram Malhotra',
    email: 'vikram.malhotra@gmail.com',
    country: 'Canada (CAD)',
    authMethod: 'Google',
    role: 'user',
    joinedDate: 'Aug 14, 2026',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
    rateAlertsCount: 1,
  },
  {
    id: 'usr-wa-1',
    name: 'Ananya Sharma',
    email: 'ananya.sharma@whatsapp.user',
    phone: '+1 (555) 382-9102',
    country: 'United Kingdom (GBP)',
    authMethod: 'WhatsApp',
    role: 'user',
    joinedDate: 'Aug 18, 2026',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
    rateAlertsCount: 2,
  },
];

interface AppContextType {
  sourceCurrency: CurrencyCode;
  setSourceCurrency: (code: CurrencyCode) => void;
  amount: number;
  setAmount: (val: number) => void;
  transferType: TransferType;
  setTransferType: (type: TransferType) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  currencies: typeof CURRENCIES;
  providers: typeof PROVIDERS;
  
  // CurrencyFreaks API Live Status
  apiStatus: 'connected' | 'fallback' | 'loading';
  lastApiUpdate: string;
  fetchLiveRates: () => Promise<void>;

  // User Auth & Admin Database State
  user: UserProfile | null;
  allUsers: RegisteredUser[];
  authModalOpen: boolean;
  authModalMode: 'login' | 'register' | 'google' | 'whatsapp';
  openAuthModal: (mode?: 'login' | 'register' | 'google' | 'whatsapp') => void;
  closeAuthModal: () => void;
  login: (email: string, name?: string) => void;
  register: (name: string, email: string, country?: string) => void;
  loginWithGoogle: (email: string, name: string, avatar?: string) => void;
  loginWithWhatsApp: (phone: string, name?: string) => void;
  logout: () => void;
  deleteUserByAdmin: (userId: string) => void;

  // Rate calculations helper
  calculateProviderQuote: (providerId: string, customAmount?: number, customCurrency?: CurrencyCode) => {
    providerId: string;
    sourceAmount: number;
    currencyCode: CurrencyCode;
    midMarketRate: number;
    effectiveRate: number;
    fixedFee: number;
    percentFee: number;
    totalFeeUSD: number;
    amountToConvert: number;
    inrReceived: number;
    inrDiffFromBest: number;
    deliverySpeed: string;
    isBestValue: boolean;
  };
}

const CURRENCYFREAKS_API_KEY = '60a698be0e384b76a15b3a478ba84a9a';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sourceCurrency, setSourceCurrency] = useState<CurrencyCode>('USD');
  const [amount, setAmount] = useState<number>(1000);
  const [transferType, setTransferType] = useState<TransferType>('all');
  const [sortBy, setSortBy] = useState<SortOption>('best_value');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [currenciesState, setCurrenciesState] = useState(CURRENCIES);

  // Live API State
  const [apiStatus, setApiStatus] = useState<'connected' | 'fallback' | 'loading'>('loading');
  const [lastApiUpdate, setLastApiUpdate] = useState<string>('');

  // Persistent Users Database
  const [allUsers, setAllUsers] = useState<RegisteredUser[]>(() => {
    const saved = localStorage.getItem('sendmoney2india_registered_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  // Active Session State
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('sendmoney2india_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default to logged-in admin Prashobh Manoj
  });

  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'google' | 'whatsapp'>('login');

  const openAuthModal = (mode: 'login' | 'register' | 'google' | 'whatsapp' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  // Helper to persist users array to localStorage
  const saveUsersDatabase = (users: RegisteredUser[]) => {
    setAllUsers(users);
    localStorage.setItem('sendmoney2india_registered_users', JSON.stringify(users));
  };

  // Helper to set active user session
  const setActiveSession = (newUser: UserProfile) => {
    setUser(newUser);
    localStorage.setItem('sendmoney2india_user', JSON.stringify(newUser));
    setAuthModalOpen(false);
  };

  const login = (email: string, name?: string) => {
    const existing = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setActiveSession(existing);
    } else {
      const displayName = name || email.split('@')[0];
      const newUser: RegisteredUser = {
        id: `usr-${Date.now()}`,
        name: displayName,
        email,
        authMethod: 'Email',
        role: email.includes('admin') ? 'admin' : 'user',
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(displayName)}`,
        rateAlertsCount: 1,
      };
      saveUsersDatabase([newUser, ...allUsers]);
      setActiveSession(newUser);
    }
  };

  const register = (name: string, email: string, country: string = 'United States (USD)') => {
    const newUser: RegisteredUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      country,
      authMethod: 'Email',
      role: email.includes('admin') ? 'admin' : 'user',
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      rateAlertsCount: 0,
    };
    saveUsersDatabase([newUser, ...allUsers]);
    setActiveSession(newUser);
  };

  const loginWithGoogle = (email: string, name: string, avatar?: string) => {
    const existing = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setActiveSession(existing);
    } else {
      const newUser: RegisteredUser = {
        id: `usr-g-${Date.now()}`,
        name,
        email,
        authMethod: 'Google',
        role: 'user',
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
        rateAlertsCount: 1,
      };
      saveUsersDatabase([newUser, ...allUsers]);
      setActiveSession(newUser);
    }
  };

  const loginWithWhatsApp = (phone: string, name?: string) => {
    const formattedPhone = phone.startsWith('+') ? phone : `+${phone}`;
    const existing = allUsers.find(u => u.phone === formattedPhone || u.email.includes(phone.replace(/\D/g, '')));

    if (existing) {
      setActiveSession(existing);
    } else {
      const displayName = name || `WhatsApp User (${phone.slice(-4)})`;
      const newUser: RegisteredUser = {
        id: `usr-wa-${Date.now()}`,
        name: displayName,
        email: `${phone.replace(/\D/g, '')}@whatsapp.user`,
        phone: formattedPhone,
        authMethod: 'WhatsApp',
        role: 'user',
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(displayName)}`,
        rateAlertsCount: 1,
      };
      saveUsersDatabase([newUser, ...allUsers]);
      setActiveSession(newUser);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sendmoney2india_user');
  };

  const deleteUserByAdmin = (userId: string) => {
    const updated = allUsers.filter(u => u.id !== userId);
    saveUsersDatabase(updated);
    if (user && user.id === userId) {
      logout();
    }
  };

  // Toggle dark/light theme
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Fetch real live rates from CurrencyFreaks API using user's key
  const fetchLiveRates = async () => {
    try {
      setApiStatus('loading');
      const res = await fetch(`https://api.currencyfreaks.com/v2.0/rates/latest?apikey=${CURRENCYFREAKS_API_KEY}`);
      const data = await res.json();

      if (data && data.rates && data.rates.INR) {
        const inrRate = parseFloat(data.rates.INR);

        setCurrenciesState(prev => {
          const next = { ...prev };

          if (next['USD']) {
            const oldRate = next['USD'].inrMidRate;
            const newRate = Number(inrRate.toFixed(2));
            const calculatedChange = oldRate && oldRate !== newRate ? Number((((newRate - oldRate) / oldRate) * 100).toFixed(2)) : 0;
            
            next['USD'] = {
              ...next['USD'],
              inrMidRate: newRate,
              change24h: calculatedChange !== 0 ? calculatedChange : CURRENCIES['USD'].change24h,
            };
          }

          ['CAD', 'GBP', 'EUR', 'AUD', 'AED', 'SGD', 'NZD'].forEach(code => {
            const key = code as CurrencyCode;
            if (next[key] && data.rates[key]) {
              const usdToForeign = parseFloat(data.rates[key]);
              if (usdToForeign > 0) {
                const foreignToInr = (1 / usdToForeign) * inrRate;
                const oldRate = next[key].inrMidRate;
                const newRate = Number(foreignToInr.toFixed(2));
                const calculatedChange = oldRate && oldRate !== newRate ? Number((((newRate - oldRate) / oldRate) * 100).toFixed(2)) : 0;
                
                next[key] = {
                  ...next[key],
                  inrMidRate: newRate,
                  change24h: calculatedChange !== 0 ? calculatedChange : CURRENCIES[key].change24h,
                };
              }
            }
          });

          return next;
        });

        setLastApiUpdate(new Date().toLocaleTimeString());
        setApiStatus('connected');
      } else {
        setApiStatus('fallback');
      }
    } catch (err) {
      console.warn('CurrencyFreaks API error, using fallback live rates:', err);
      setApiStatus('fallback');
    }
  };

  useEffect(() => {
    fetchLiveRates();
    const interval = setInterval(() => {
      fetchLiveRates();
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const calculateProviderQuote = (providerId: string, customAmount?: number, customCurrency?: CurrencyCode) => {
    const amt = customAmount ?? amount;
    const curr = customCurrency ?? sourceCurrency;
    const provider = PROVIDERS.find(p => p.id === providerId) || PROVIDERS[0];
    const currencyObj = currenciesState[curr] || currenciesState['USD'];

    const midRate = currencyObj.inrMidRate;
    const providerRateConfig = provider.rates[curr] || provider.rates['USD'];

    const marginDecimal = providerRateConfig.marginPercent / 100;
    const effectiveRate = Number((midRate * (1 - marginDecimal)).toFixed(4));

    const fixedFee = providerRateConfig.fixedFee;
    const totalFeeUSD = fixedFee;
    const amountToConvert = Math.max(0, amt - totalFeeUSD);
    const inrReceived = Math.round(amountToConvert * effectiveRate);

    return {
      providerId: provider.id,
      sourceAmount: amt,
      currencyCode: curr,
      midMarketRate: midRate,
      effectiveRate,
      fixedFee,
      percentFee: providerRateConfig.marginPercent,
      totalFeeUSD,
      amountToConvert,
      inrReceived,
      inrDiffFromBest: 0,
      deliverySpeed: providerRateConfig.deliverySpeed,
      isBestValue: false,
    };
  };

  return (
    <AppContext.Provider
      value={{
        sourceCurrency,
        setSourceCurrency,
        amount,
        setAmount,
        transferType,
        setTransferType,
        sortBy,
        setSortBy,
        theme,
        toggleTheme,
        searchOpen,
        setSearchOpen,
        currencies: currenciesState,
        providers: PROVIDERS,
        apiStatus,
        lastApiUpdate,
        fetchLiveRates,
        user,
        allUsers,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        loginWithGoogle,
        loginWithWhatsApp,
        logout,
        deleteUserByAdmin,
        calculateProviderQuote,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
