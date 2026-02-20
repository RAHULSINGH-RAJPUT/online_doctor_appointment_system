import React from 'react';

export const Skeleton = ({ type, className = '' }) => {
    const classes = `skeleton skeleton-${type} ${className}`;
    return <div className={classes}></div>;
};

export const DoctorCardSkeleton = () => (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', padding: '32px', height: '100%' }}>
        <Skeleton type="avatar" style={{ marginBottom: '24px' }} />
        <Skeleton type="title" style={{ width: '80%', marginBottom: '12px' }} />
        <Skeleton type="text" style={{ width: '40%', marginBottom: '24px' }} />
        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--glass-border)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between' }}>
            <Skeleton type="text" style={{ width: '30%' }} />
            <Skeleton type="text" style={{ width: '40%' }} />
        </div>
    </div>
);
