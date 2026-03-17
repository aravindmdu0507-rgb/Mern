import './Loader.css';

// Spinner Loader
export const Spinner = ({ size = 'md', className = '' }) => {
    return (
        <div className={`spinner spinner-${size} ${className}`}>
            <div className="spinner-circle"></div>
        </div>
    );
};

// Full Page Loader
export const PageLoader = ({ text = 'Loading...' }) => {
    return (
        <div className="page-loader">
            <div className="page-loader-content">
                <Spinner size="lg" />
                <p>{text}</p>
            </div>
        </div>
    );
};

// Skeleton Loader
export const Skeleton = ({
    width = '100%',
    height = '20px',
    borderRadius = 'var(--radius-sm)',
    className = ''
}) => {
    return (
        <div
            className={`skeleton ${className}`}
            style={{ width, height, borderRadius }}
        />
    );
};

// Card Skeleton
export const CardSkeleton = () => {
    return (
        <div className="card-skeleton glass-card">
            <Skeleton height="200px" borderRadius="var(--radius-lg) var(--radius-lg) 0 0" />
            <div className="card-skeleton-content">
                <Skeleton width="70%" height="24px" />
                <Skeleton width="50%" height="16px" />
                <div className="card-skeleton-row">
                    <Skeleton width="30%" height="32px" />
                    <Skeleton width="40%" height="40px" />
                </div>
            </div>
        </div>
    );
};

// Table Skeleton
export const TableSkeleton = ({ rows = 5, columns = 4 }) => {
    return (
        <div className="table-skeleton">
            <div className="table-skeleton-header">
                {Array(columns).fill(0).map((_, i) => (
                    <Skeleton key={i} height="20px" />
                ))}
            </div>
            {Array(rows).fill(0).map((_, i) => (
                <div key={i} className="table-skeleton-row">
                    {Array(columns).fill(0).map((_, j) => (
                        <Skeleton key={j} height="16px" />
                    ))}
                </div>
            ))}
        </div>
    );
};

export default Spinner;
