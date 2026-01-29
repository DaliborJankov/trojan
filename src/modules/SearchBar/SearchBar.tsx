import { useState } from 'react';
import { useSetAtom } from 'jotai';

import { Button, Input } from '@/components';
import { currentTokenAtom } from '@/store';
import { isValidSolanaAddress } from '@/utils';

export const SearchBar = () => {
  const [error, setError] = useState<string | undefined>();
  const setCurrentToken = useSetAtom(currentTokenAtom);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const trimmed = (data.address as string)?.trim() ?? '';

    if (!isValidSolanaAddress(trimmed)) {
      setError('Please enter a valid Solana token address');
      return;
    }

    setError(undefined);
    setCurrentToken(trimmed);
  };

  return (
    <form className="flex w-full flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
      <Input name="address" placeholder="Enter token address" error={error} />
      <Button type="submit" className="sm:w-32">
        Search
      </Button>
    </form>
  );
};
