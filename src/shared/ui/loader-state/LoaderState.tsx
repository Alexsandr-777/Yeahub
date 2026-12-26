import { LoaderSpinner } from "../loader-spinner/LoaderSpinner";

export function LoaderState() {
  return (
    <div className="w-full min-h-100 flex items-center justify-center mx-auto ">
      <LoaderSpinner />
    </div>
  );
}
