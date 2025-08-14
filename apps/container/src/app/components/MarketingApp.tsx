import { mount } from 'MarketingApp/MarketingApp'; // Ensure the import matches your remote expose
import React, { useRef, useEffect } from 'react';

const RemoteWrapper: React.FC = () => {
    // Use HTMLDivElement type for the ref
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (ref.current) {
            mount(ref.current); // Call remote mount only if ref exists
        }
    }, []);

    return <div ref={ref}></div>;
};

export default RemoteWrapper;
