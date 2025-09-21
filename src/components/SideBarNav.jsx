import {
  HomeIcon,
  CubeIcon,
  ShoppingBagIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  DocumentArrowUpIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  PhotoIcon,
  ChevronDownIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

// SidebarNav Component
export default function SidebarNav({ activePage, onNavigate, isVerified }) {
  const navigationItems = [
    { id: "Dashboard", label: "Dashboard", icon: HomeIcon },
    { id: "Products", label: "Products", icon: CubeIcon },
    { id: "Orders", label: "Orders", icon: ShoppingBagIcon },
    { id: "Analytics", label: "Analytics", icon: ChartBarIcon },
    { id: "Messages", label: "Messages", icon: ChatBubbleLeftRightIcon },
    { id: "Storefront Settings", label: "Storefront Settings", icon: Cog6ToothIcon },
  ];

  const handleNavClick = (itemId) => {
    if (!isVerified && itemId !== "Dashboard") return;
    onNavigate(itemId);
  };

  return (
    <nav className="w-64 bg-white dark:bg-gray-800/20 shadow-lg rounded-lg p-4 font-display m-4">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[#38e07b]">Local Hub</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Seller Dashboard</p>
      </div>
      <div className="space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          const isDisabled = !isVerified && item.id !== "Dashboard";

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              disabled={isDisabled}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
                ${
                  isActive
                    ? "bg-[#38e07b]/20 text-[#38e07b] shadow-sm"
                    : isDisabled
                      ? "text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-50"
                      : "text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/30"
                }
              `}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
