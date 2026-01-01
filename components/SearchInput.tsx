"use client";
import { usePathname, useSearchParams, useRouter } from 'next/navigation'
import React from 'react'
import Image from 'next/image';
import { formUrlQuery, removeKeysFromUrlQuery } from '@jsmastery/utils';

const SearchInput = () => {
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();

    // initialize from current URL so we don't trigger a navigation on mount
    const initialTopic = searchParams.get('topic') || '';
    const [searchQuery, setSearchQuery] = React.useState(initialTopic);

    React.useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            const currentTopic = searchParams.get('topic') || '';

            if (searchQuery) {
                // Only navigate if the topic actually changed
                if (searchQuery === currentTopic) return;
                const newUrl = formUrlQuery({
                    params: searchParams.toString(),
                    key: 'topic',
                    value: searchQuery,
                });
                router.push(newUrl, { scroll: false });
            } else {
                // Only remove the topic param if it exists currently
                if (currentTopic && pathname === '/companions') {
                    const newUrl = removeKeysFromUrlQuery({
                        params: searchParams.toString(),
                        keysToRemove: ['topic'],
                    });
                    router.push(newUrl, { scroll: false });
                }
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery, router, searchParams, pathname]);

    return (
        <div className='relative border border-black rounded-lg items-center flex gap-2 px-2 py-1 h-fit'>
            <Image src='/icons/search.svg' alt='search-icon' width={15} height={15} />
            <input 
                placeholder='Search Companions ...'
                className='outline-none'
                value={searchQuery}
                onChange={(e) => {
                    setSearchQuery(e.target.value);
                }}
            />
        </div>
    )
}

export default SearchInput