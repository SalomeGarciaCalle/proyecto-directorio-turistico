export default function ImageWrapper({ children }: { children?: React.ReactNode }) {
  return (
    <div className="w-[300px] h-48 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100">
      {children}
    </div>
  );
}

