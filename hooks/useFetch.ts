/**
 * useFetch - Custom hook for data fetching
 * Provides loading, error, and data states
 */
import { useState, useEffect, useCallback } from 'react';

interface UseFetchState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

interface UseFetchReturn<T> extends UseFetchState<T> {
    refetch: () => Promise<void>;
}

export function useFetch<T>(
    fetchFn: () => Promise<T>,
    dependencies: any[] = []
): UseFetchReturn<T> {
    const [state, setState] = useState<UseFetchState<T>>({
        data: null,
        loading: true,
        error: null,
    });

    const fetchData = useCallback(async () => {
        setState(prev => ({ ...prev, loading: true, error: null }));
        try {
            const data = await fetchFn();
            setState({ data, loading: false, error: null });
        } catch (err: any) {
            setState({ data: null, loading: false, error: err.message });
        }
    }, dependencies);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {
        ...state,
        refetch: fetchData,
    };
}

export default useFetch;
