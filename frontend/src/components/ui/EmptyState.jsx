export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="cx-card p-10 text-center flex flex-col items-center justify-center">
      {Icon && (
        <div className="w-11 h-11 rounded-xl bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] flex items-center justify-center mb-4">
          <Icon className="w-5 h-5" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-base font-semibold text-[#25233A] dark:text-[#F4F3FA] mb-1">
        {title}
      </h3>
      <p className="text-sm text-[#858398] max-w-sm mb-5">{description}</p>
      {action}
    </div>
  );
}
