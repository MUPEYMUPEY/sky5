import { Button as SharedButton, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
type Props = Omit<ButtonProps, 'variant'> & { variant?: ButtonProps['variant'] | 'import' | 'field' | 'nav' };
export function Button({ variant = 'default', className, ...props }: Props) {
  const special = variant === 'import' || variant === 'field' || variant === 'nav';
  return <SharedButton {...props} variant={special ? (variant === 'import' ? 'default' : 'ghost') : variant}
    className={cn(special && ({ import: 'import-button', field: 'field-button justify-start', nav: 'nav-button justify-start' }[variant]), className)} />;
}
