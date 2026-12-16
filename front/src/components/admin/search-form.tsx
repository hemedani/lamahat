"use client";

import { useRouter } from "@/i18n/navigation";
import { Input } from "@/components/ui/admin";
import { Button } from "@/components/ui/admin";
import { SearchIcon } from "@/components/ui/icons";

export function SearchForm({
  basePath,
  defaultValue = "",
  placeholder,
  searchLabel,
}: {
  basePath: string;
  defaultValue?: string;
  placeholder: string;
  searchLabel: string;
}) {
  const router = useRouter();

  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const value = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        router.push(value ? `${basePath}?q=${encodeURIComponent(value)}` : basePath);
      }}
    >
      <div className="relative">
        <SearchIcon size={15} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-faint" />
        <Input
          name="q"
          defaultValue={defaultValue}
          placeholder={placeholder}
          aria-label={searchLabel}
          className="ps-8"
        />
      </div>
      <Button type="submit" variant="secondary" size="sm">
        {searchLabel}
      </Button>
    </form>
  );
}
