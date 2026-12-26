interface Props {
  children: React.ReactNode;
}

export const Layout: React.FC<Props> = ({ children }) => {
  return (
    <div className="app-bg h-dvh w-dvw">
      <div className="overflow-auto h-full w-full scrollbar-stable">
        <div className="w-full h-full px-8 py-8 app-container min-w-[480px]">
          <div className="m-auto w-full h-full max-w-[960px] flex flex-col gap-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
