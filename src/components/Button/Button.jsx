import './Button.css';

export const Button = ({ variant = 'primary', isLoading, isDisabled, children, onClick }) => {
  const disabled = isDisabled || isLoading;
  const classes = `btn btn-${variant} ${isDisabled ? 'btn-disabled' : ''} ${isLoading ? 'btn-loading' : ''}`.trim();
  
  return (
    <button className={classes} disabled={disabled} onClick={onClick}>
      {isLoading && <span data-testid="spinner" className="spinner"></span>}
      {children}
    </button>
  );
};
