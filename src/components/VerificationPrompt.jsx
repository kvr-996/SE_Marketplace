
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
export default function VerificationPrompt({ status, onFileSelect }) {
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && onFileSelect) {
      onFileSelect(file);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] p-6">
      <div className="bg-white dark:bg-gray-800/20 rounded-lg shadow-lg p-8 max-w-md w-full text-center font-display">
        <div className="mb-6">
          <div className="bg-yellow-100 dark:bg-yellow-900/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Account Verification Required</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-1">
            Status: <span className="font-semibold text-[#38e07b]">{status}</span>
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Please upload a verification document to complete your seller account setup.
          </p>
        </div>

        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 hover:border-[#38e07b] transition-colors duration-200">
            <DocumentArrowUpIcon className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-3" />
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Upload your business license, tax ID, or other verification document
            </p>

            <label className="relative cursor-pointer">
              <input
                type="file"
                className="sr-only"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileChange}
              />
              <div className="bg-[#38e07b] hover:bg-[#2bc968] text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 inline-flex items-center space-x-2">
                <DocumentArrowUpIcon className="h-5 w-5" />
                <span>Choose File</span>
              </div>
            </label>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-500">
            Supported formats: PDF, JPG, PNG, DOC, DOCX (Max 10MB)
          </p>
        </div>
      </div>
    </div>
  );
}
