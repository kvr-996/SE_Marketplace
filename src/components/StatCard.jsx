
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
export default function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="bg-white dark:bg-gray-800/20 rounded-lg shadow-lg p-6 font-display">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">{value}</p>
        </div>
        <div className="ml-4">
          <div className="bg-[#38e07b]/10 p-3 rounded-lg">
            <Icon className="h-6 w-6 text-[#38e07b]" />
          </div>
        </div>
      </div>
    </div>
  );
}