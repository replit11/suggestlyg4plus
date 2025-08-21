import React, { useState, useEffect, useCallback } from &#39;react&#39;;
import { motion, AnimatePresence } from &#39;framer-motion&#39;;
import {
  CreditCard,
  DollarSign,
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  Calendar,
  Users,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Upload,
  RefreshCw,
  Settings,
  Plus,
  Minus,
  Edit,
  Trash2,
  EyeOff,
  Lock,
  Unlock,
  Key,
  Bell,
  Mail,
  Phone,
  Globe,
  MapPin,
  Building,
  User,
  Star,
  Award,
  Trophy,
  Crown,
  Zap,
  Lightning,
  Rocket,
  Target,
  Filter,
  Search,
  SortAsc,
  SortDesc,
  MoreHorizontal,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Home,
  Menu,
  X,
  Check,
  Loader2,
  Info,
  HelpCircle,
  FileText,
  Receipt,
  Wallet,
  Banknote,
  Coins,
  PiggyBank,
  Calculator,
  Percent,
  Hash,
  Hash as HashIcon,
  Percent as PercentIcon,
  Calculator as CalculatorIcon,
  PiggyBank as PiggyBankIcon,
  Coins as CoinsIcon,
  Banknote as BanknoteIcon,
  Wallet as WalletIcon,
  Receipt as ReceiptIcon,
  FileText as FileTextIcon,
  HelpCircle as HelpCircleIcon,
  Info as InfoIcon,
  Loader2 as Loader2Icon,
  Check as CheckIcon,
  X as XIcon,
  Menu as MenuIcon,
  Home as HomeIcon,
  ArrowDown as ArrowDownIcon,
  ArrowUp as ArrowUpIcon,
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
  ExternalLink as ExternalLinkIcon,
  MoreHorizontal as MoreHorizontalIcon,
  SortDesc as SortDescIcon,
  SortAsc as SortAscIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  Target as TargetIcon,
  Rocket as RocketIcon,
  Lightning as LightningIcon,
  Zap as ZapIcon,
  Crown as CrownIcon,
  Trophy as TrophyIcon,
  Award as AwardIcon,
  Star as StarIcon,
  User as UserIcon,
  Building as BuildingIcon,
  MapPin as MapPinIcon,
  Globe as GlobeIcon,
  Phone as PhoneIcon,
  Mail as MailIcon,
  Bell as BellIcon,
  Key as KeyIcon,
  Unlock as UnlockIcon,
  Lock as LockIcon,
  EyeOff as EyeOffIcon,
  Eye as EyeIcon,
  Trash2 as Trash2Icon,
  Edit as EditIcon,
  Minus as MinusIcon,
  Plus as PlusIcon,
  Settings as SettingsIcon,
  RefreshCw as RefreshCwIcon,
  Upload as UploadIcon,
  Download as DownloadIcon,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
  BarChart3 as BarChart3Icon,
  TrendingDown as TrendingDownIcon,
  TrendingUp as TrendingUpIcon,
  Users as UsersIcon,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  XCircle as XCircleIcon,
  AlertTriangle as AlertTriangleIcon,
  CheckCircle as CheckCircleIcon,
  Shield as ShieldIcon,
  DollarSign as DollarSignIcon,
  CreditCard as CreditCardIcon } from &#39;lucide-react&#39;;
import toast from &#39;react-hot-toast&#39;;

const AdvancedPaymentSystem = ($2) => {
  const [selectedTab, setSelectedTab] = useState(&#39;overview&#39;);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Initialize data
  useEffect(() => {
    // Payment methods
    setPaymentMethods([
      {
        id: 1,
        type: &#39;credit_card&#39;,
        name: &#39;Visa ending in 4242&#39;,
        last4: &#39;4242&#39;,
        brand: &#39;visa&#39;,
        expiry: &#39;12/25&#39;,
        isDefault: true,
        status: &#39;active&#39;,
      },
      {
        id: 2,
        type: &#39;credit_card&#39;,
        name: &#39;Mastercard ending in 5555&#39;,
        last4: &#39;5555&#39;,
        brand: &#39;mastercard&#39;,
        expiry: &#39;08/26&#39;,
        isDefault: false,
        status: &#39;active&#39;,
      },
      {
        id: 3,
        type: &#39;bank_account&#39;,
        name: &#39;Bank Account ending in 1234&#39;,
        last4: &#39;1234&#39;,
        brand: &#39;bank&#39;,
        expiry: null,
        isDefault: false,
        status: &#39;active&#39;,
      },
    ]);

    // Transactions
    setTransactions([
      {
        id: 1,
        amount: 99.99,
        currency: &#39;USD&#39;,
        status: &#39;completed&#39;,
        type: &#39;subscription&#39;,
        description: &#39;Premium Plan - Monthly&#39;,
        date: new Date(Date.now() - 86400000),
        paymentMethod: &#39;Visa ending in 4242&#39;,
      },
      {
        id: 2,
        amount: 199.99,
        currency: &#39;USD&#39;,
        status: &#39;completed&#39;,
        type: &#39;one_time&#39;,
        description: &#39;Enterprise Add-on&#39;,
        date: new Date(Date.now() - 172800000),
        paymentMethod: &#39;Visa ending in 4242&#39;,
      },
      {
        id: 3,
        amount: 49.99,
        currency: &#39;USD&#39;,
        status: &#39;pending&#39;,
        type: &#39;subscription&#39;,
        description: &#39;Basic Plan - Monthly&#39;,
        date: new Date(Date.now() - 259200000),
        paymentMethod: &#39;Mastercard ending in 5555&#39;,
      },
      {
        id: 4,
        amount: 299.99,
        currency: &#39;USD&#39;,
        status: &#39;failed&#39;,
        type: &#39;one_time&#39;,
        description: &#39;Custom Development&#39;,
        date: new Date(Date.now() - 345600000),
        paymentMethod: &#39;Bank Account ending in 1234&#39;,
      },
    ]);

    // Subscriptions
    setSubscriptions([
      {
        id: 1,
        name: &#39;Premium Plan&#39;,
        amount: 99.99,
        currency: &#39;USD&#39;,
        interval: &#39;monthly&#39;,
        status: &#39;active&#39;,
        nextBilling: new Date(Date.now() + 2592000000),
        startDate: new Date(Date.now() - 2592000000),
      },
      {
        id: 2,
        name: &#39;Basic Plan&#39;,
        amount: 49.99,
        currency: &#39;USD&#39;,
        interval: &#39;monthly&#39;,
        status: &#39;active&#39;,
        nextBilling: new Date(Date.now() + 2592000000),
        startDate: new Date(Date.now() - 5184000000),
      },
    ]);

    // Analytics
    setAnalytics({
      totalRevenue: 15499.99,
      monthlyGrowth: 23.5,
      activeSubscriptions: 1250,
      conversionRate: 8.7,
      averageOrderValue: 124.5,
      refundRate: 2.1,
    });
  }, []);

  const handleAddPaymentMethod = useCallback((
    toast.success(&#39;Add payment method functionality would be implemented here&#39;);
  ) => {$2}, []);

  const handleEditPaymentMethod = useCallback((method) => {
    toast.success(`Edit ${method.name} functionality would be implemented here`);
  }, []);

  const handleDeletePaymentMethod = useCallback((
    setPaymentMethods((prev) => prev.filter((m) => m.id !==methodId));
    toast.success(&#39;Payment method removed successfully&#39;);
  ) => {$2}, []);

  const handleSetDefaultPaymentMethod = useCallback((methodId) => {
    setPaymentMethods((prev) =>
      prev.map((m) => ({
        ...m,
        isDefault: m.id === methodId,
      }))
    );
    toast.success(&#39;Default payment method updated&#39;);
  }, []);

  const PaymentMethodCard = ({ method }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className=&quot;bg-white rounded-xl shadow-lg p-6 border border-gray-100&quot;
    >
      <div className=&quot;flex items-center justify-between mb-4&quot;>
        <div className=&quot;flex items-center space-x-3&quot;>
          <div className=&quot;p-2 rounded-lg bg-blue-100&quot;>
            <CreditCard className=&quot;w-5 h-5 text-blue-600&quot; />
          </div>
          <div>
            <h3 className=&quot;font-semibold text-gray-900&quot;>{method.name}</h3>
            <p className=&quot;text-sm text-gray-600&quot;>
              {method.brand === &#39;visa&#39;
                ? &#39;Visa&#39;
                : method.brand === &#39;mastercard&#39;
                  ? &#39;Mastercard&#39;
                  : &#39;Bank Account&#39;}
            </p>
          </div>
        </div>
        <div className=&quot;flex items-center space-x-2&quot;>
          {method.isDefault && (
            <span className=&quot;px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium&quot;>
              Default
            </span>
          )}
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              method.status === &#39;active&#39; ? &#39;bg-green-100 text-green-700&#39; : &#39;bg-red-100 text-red-700&#39;
            }`}
          >
            {method.status}
          </span>
        </div>
      </div>

      <div className=&quot;flex items-center justify-between&quot;>
        <div className=&quot;text-sm text-gray-600&quot;>Expires: {method.expiry || &#39;N/A&#39;}</div>
        <div className=&quot;flex space-x-2&quot;>
          {!method.isDefault && (
            <button
              onClick={() => handleSetDefaultPaymentMethod(method.id)}
              className=&quot;px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs hover:bg-blue-200 transition-colors&quot;
            >
              Set Default
            </button>
          )}
          <button
            onClick={() => handleEditPaymentMethod(method)}
            className=&quot;px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs hover:bg-gray-200 transition-colors&quot;
          >
            Edit
          </button>
          <button
            onClick={() => handleDeletePaymentMethod(method.id)}
            className=&quot;px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs hover:bg-red-200 transition-colors&quot;
          >
            Remove
          </button>
        </div>
      </div>
    </motion.div>
  );

  const TransactionCard = ($2) => {
    const statusColors = {
      completed: &#39;green&#39;,
      pending: &#39;yellow&#39;,
      failed: &#39;red&#39;,
    };
    const color = statusColors[transaction.status];

    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className={`bg-white rounded-lg p-4 border-l-4 border-${color}-500`}
      >
        <div className=&quot;flex items-center justify-between mb-3&quot;>
          <div>
            <h4 className=&quot;font-semibold text-gray-900&quot;>{transaction.description}</h4>
            <p className=&quot;text-sm text-gray-600&quot;>{transaction.paymentMethod}</p>
          </div>
          <div className=&quot;text-right&quot;>
            <div className=&quot;text-lg font-bold text-gray-900&quot;>${transaction.amount.toFixed(2)}</div>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium bg-${color}-100 text-${color}-700`}
            >
              {transaction.status}
            </span>
          </div>
        </div>

        <div className=&quot;flex items-center justify-between text-sm text-gray-600&quot;>
          <span>{transaction.date.toLocaleDateString()}</span>
          <span className=&quot;capitalize&quot;>{transaction.type.replace(&#39;_&#39;, &#39; &#39;)}</span>
        </div>
      </motion.div>
    );
  };

  const SubscriptionCard = ({ subscription }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className=&quot;bg-white rounded-xl shadow-lg p-6 border border-gray-100&quot;
    >
      <div className=&quot;flex items-center justify-between mb-4&quot;>
        <div>
          <h3 className=&quot;text-lg font-semibold text-gray-900&quot;>{subscription.name}</h3>
          <p className=&quot;text-sm text-gray-600&quot;>
            {subscription.interval} billing • ${subscription.amount.toFixed(2)}/
            {subscription.interval}
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            subscription.status === &#39;active&#39;
              ? &#39;bg-green-100 text-green-700&#39;
              : &#39;bg-red-100 text-red-700&#39;
          }`}
        >
          {subscription.status}
        </span>
      </div>

      <div className=&quot;space-y-3&quot;>
        <div className=&quot;flex justify-between text-sm&quot;>
          <span className=&quot;text-gray-600&quot;>Next billing:</span>
          <span className=&quot;text-gray-900&quot;>{subscription.nextBilling.toLocaleDateString()}</span>
        </div>
        <div className=&quot;flex justify-between text-sm&quot;>
          <span className=&quot;text-gray-600&quot;>Started:</span>
          <span className=&quot;text-gray-900&quot;>{subscription.startDate.toLocaleDateString()}</span>
        </div>
      </div>

      <div className=&quot;mt-4 flex space-x-2&quot;>
        <button className=&quot;flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm&quot;>
          Manage
        </button>
        <button className=&quot;px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm&quot;>
          Cancel
        </button>
      </div>
    </motion.div>
  );

  const MetricCard = ({ title, value, change, icon: Icon, color = &#39;blue&#39;, trend = &#39;up&#39; }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className=&quot;bg-white rounded-xl shadow-lg p-6 border border-gray-100&quot;
    >
      <div className=&quot;flex items-center justify-between mb-4&quot;>
        <div className={`p-2 rounded-lg bg-${color}-100`}>
          <Icon className={`w-6 h-6 text-${color}-600`} />
        </div>
        <div
          className={`flex items-center space-x-1 text-sm ${
            trend === &#39;up&#39; ? &#39;text-green-600&#39; : &#39;text-red-600&#39;
          }`}
        >
          {trend === &#39;up&#39; ? (
            <TrendingUp className=&quot;w-4 h-4&quot; />
          ) : (
            <TrendingDown className=&quot;w-4 h-4&quot; />
          )}
          <span>{change}</span>
        </div>
      </div>
      <h3 className=&quot;text-2xl font-bold text-gray-900 mb-1&quot;>{value}</h3>
      <p className=&quot;text-gray-600 text-sm&quot;>{title}</p>
    </motion.div>
  );

  return (
    <div className=&quot;min-h-screen bg-gradient-to-br from-green-50 to-blue-50&quot;>
      {/* Header */}
      <div className=&quot;bg-white shadow-sm border-b border-gray-200&quot;>
        <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6&quot;>
          <div className=&quot;flex items-center justify-between&quot;>
            <div>
              <h1 className=&quot;text-3xl font-bold text-gray-900 flex items-center space-x-3&quot;>
                <DollarSign className=&quot;w-8 h-8 text-green-600&quot; />
                <span>Advanced Payment System</span>
                <div className=&quot;flex items-center space-x-2&quot;>
                  <Shield className=&quot;w-5 h-5 text-green-500&quot; />
                  <span className=&quot;text-sm text-green-600 font-medium&quot;>Secure</span>
                </div>
              </h1>
              <p className=&quot;text-gray-600 mt-1&quot;>
                Comprehensive payment management and financial analytics
              </p>
            </div>

            <div className=&quot;flex items-center space-x-4&quot;>
              <button className=&quot;px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2&quot;>
                <Download className=&quot;w-4 h-4&quot; />
                <span>Export</span>
              </button>

              <button className=&quot;px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2&quot;>
                <Plus className=&quot;w-4 h-4&quot; />
                <span>Add Payment</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8&quot;>
        {/* Analytics Overview */}
        <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8&quot;>
          <MetricCard
            title=&quot;Total Revenue&quot;
            value={`$${analytics.totalRevenue?.toLocaleString() || &#39;0&#39;}`}
            change={`+${analytics.monthlyGrowth || 0}%`}
            icon={DollarSign}
            color=&quot;green&quot;
            trend=&quot;up&quot;
          />
          <MetricCard
            title=&quot;Active Subscriptions&quot;
            value={analytics.activeSubscriptions?.toLocaleString() || &#39;0&#39;}
            change=&quot;+12.5%&quot;
            icon={Users}
            color=&quot;blue&quot;
            trend=&quot;up&quot;
          />
          <MetricCard
            title=&quot;Conversion Rate&quot;
            value={`${analytics.conversionRate || 0}%`}
            change=&quot;+2.1%&quot;
            icon={Percent}
            color=&quot;purple&quot;
            trend=&quot;up&quot;
          />
          <MetricCard
            title=&quot;Avg Order Value&quot;
            value={`$${analytics.averageOrderValue || 0}`}
            change=&quot;+5.3%&quot;
            icon={Calculator}
            color=&quot;orange&quot;
            trend=&quot;up&quot;
          />
        </div>

        {/* Tabs */}
        <div className=&quot;flex space-x-1 bg-white rounded-lg p-1 mb-8 shadow-sm&quot;>
          {[&#39;overview&#39;, &#39;payments&#39;, &#39;transactions&#39;, &#39;subscriptions&#39;, &#39;analytics&#39;].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedTab === tab
                  ? &#39;bg-green-600 text-white&#39;
                  : &#39;text-gray-600 hover:text-gray-900 hover:bg-gray-100&#39;
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode=&quot;wait&quot;>
          {selectedTab === &#39;overview&#39; && (
            <motion.div
              key=&quot;overview&quot;
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className=&quot;grid grid-cols-1 lg:grid-cols-2 gap-8&quot;
            >
              {/* Recent Transactions */}
              <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
                <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Recent Transactions</h3>
                <div className=&quot;space-y-4&quot;>
                  {transactions.slice(0, 5).map((transaction) => (
                    <TransactionCard key={transaction.id} transaction={transaction} />
                  ))}
                </div>
              </div>

              {/* Active Subscriptions */}
              <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
                <h3 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Active Subscriptions</h3>
                <div className=&quot;space-y-4&quot;>
                  {subscriptions.map((subscription) => (
                    <SubscriptionCard key={subscription.id} subscription={subscription} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {selectedTab === &#39;payments&#39; && (
            <motion.div
              key=&quot;payments&quot;
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className=&quot;space-y-6&quot;
            >
              <div className=&quot;flex items-center justify-between&quot;>
                <h3 className=&quot;text-lg font-semibold text-gray-900&quot;>Payment Methods</h3>
                <button
                  onClick={handleAddPaymentMethod}
                  className=&quot;px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2&quot;
                >
                  <Plus className=&quot;w-4 h-4&quot; />
                  <span>Add Payment Method</span>
                </button>
              </div>

              <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6&quot;>
                {paymentMethods.map((method) => (
                  <PaymentMethodCard key={method.id} method={method} />
                ))}
              </div>
            </motion.div>
          )}

          {selectedTab === &#39;transactions&#39; && (
            <motion.div
              key=&quot;transactions&quot;
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className=&quot;bg-white rounded-xl shadow-lg p-6&quot;
            >
              <h3 className=&quot;text-lg font-semibold text-gray-900 mb-6&quot;>Transaction History</h3>
              <div className=&quot;space-y-4&quot;>
                {transactions.map((transaction) => (
                  <TransactionCard key={transaction.id} transaction={transaction} />
                ))}
              </div>
            </motion.div>
          )}

          {selectedTab === &#39;subscriptions&#39; && (
            <motion.div
              key=&quot;subscriptions&quot;
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className=&quot;space-y-6&quot;
            >
              <h3 className=&quot;text-lg font-semibold text-gray-900&quot;>Subscriptions</h3>
              <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6&quot;>
                {subscriptions.map((subscription) => (
                  <SubscriptionCard key={subscription.id} subscription={subscription} />
                ))}
              </div>
            </motion.div>
          )}

          {selectedTab === &#39;analytics&#39; && (
            <motion.div
              key=&quot;analytics&quot;
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className=&quot;space-y-6&quot;
            >
              <h3 className=&quot;text-lg font-semibold text-gray-900&quot;>Financial Analytics</h3>
              <div className=&quot;grid grid-cols-1 lg:grid-cols-2 gap-8&quot;>
                <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
                  <h4 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>Revenue Trends</h4>
                  <div className=&quot;h-64 bg-gray-100 rounded-lg flex items-center justify-center&quot;>
                    <BarChart3 className=&quot;w-12 h-12 text-gray-400&quot; />
                  </div>
                </div>

                <div className=&quot;bg-white rounded-xl shadow-lg p-6&quot;>
                  <h4 className=&quot;text-lg font-semibold text-gray-900 mb-4&quot;>
                    Payment Methods Distribution
                  </h4>
                  <div className=&quot;h-64 bg-gray-100 rounded-lg flex items-center justify-center&quot;>
                    <PieChart className=&quot;w-12 h-12 text-gray-400&quot; />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdvancedPaymentSystem;
