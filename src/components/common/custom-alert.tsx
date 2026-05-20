import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type AlertVariant = 'default' | 'destructive' | 'success' | 'warning' | 'info';

interface CustomAlertProps {
  variant?: AlertVariant;
  title?: string;
  description: string;
  onClose?: () => void;
  className?: string;
}

export function CustomAlert({
  variant = 'default',
  title,
  description,
  onClose,
  className,
}: CustomAlertProps) {
  const icons = {
    default: Info,
    destructive: XCircle,
    success: CheckCircle2,
    warning: AlertCircle,
    info: Info,
  };

  const Icon = icons[variant];

  const variantStyles = {
    default: 'border-blue-500/50 text-blue-900 dark:text-blue-100 bg-blue-50 dark:bg-blue-950/50',
    destructive: '',
    success: 'border-green-500/50 text-green-900 dark:text-green-100 bg-green-50 dark:bg-green-950/50',
    warning: 'border-yellow-500/50 text-yellow-900 dark:text-yellow-100 bg-yellow-50 dark:bg-yellow-950/50',
    info: 'border-blue-500/50 text-blue-900 dark:text-blue-100 bg-blue-50 dark:bg-blue-950/50',
  };

  return (
    <Alert
      variant={variant === 'success' || variant === 'warning' || variant === 'info' ? 'default' : variant}
      className={cn(variantStyles[variant], className)}
    >
      <Icon className="h-4 w-4" />
      {title && <AlertTitle>{title}</AlertTitle>}
      <AlertDescription>{description}</AlertDescription>
      {onClose && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 h-6 w-6"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Button>
      )}
    </Alert>
  );
}

export function ErrorAlert({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        {message}
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} className="mt-2">
            Try Again
          </Button>
        )}
      </AlertDescription>
    </Alert>
  );
}

export function SuccessAlert({ message }: { message: string }) {
  return (
    <CustomAlert
      variant="success"
      title="Success"
      description={message}
    />
  );
}

export function WarningAlert({ message }: { message: string }) {
  return (
    <CustomAlert
      variant="warning"
      title="Warning"
      description={message}
    />
  );
}

export function InfoAlert({ message }: { message: string }) {
  return (
    <CustomAlert
      variant="info"
      title="Info"
      description={message}
    />
  );
}
