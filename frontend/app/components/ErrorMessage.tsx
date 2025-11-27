import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="text-center py-12">
      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 max-w-md mx-auto">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-red-800 mb-3">
          Ocorreu um erro
        </h3>
        <p className="text-red-700 mb-6 leading-relaxed">
          {message}
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-3 mx-auto shadow-lg"
          >
            <RefreshCw className="h-5 w-5" />
            Tentar Novamente
          </button>
        )}
      </div>
    </div>
  );
}