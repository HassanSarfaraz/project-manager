// Shared avatar component.
export default function Avatar({ name = '?' }) {
  return (
    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-100 text-xs font-semibold text-blue-800 sm:h-8 sm:w-8 sm:text-sm">
      {name[0]?.toUpperCase()}
    </span>
  );
}
