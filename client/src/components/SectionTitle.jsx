const SectionTitle = ({ subTitle, title }) => {
  return (
    <div>
      <div className=" flex items-center justify-start gap-2 mb-2">
        <div className="w-3 h-3 bg-red-600"></div>
        <h5 className="text-sm font-semibold text-red-400"> {subTitle}</h5>
      </div>
      <h2 className="text-4xl font-bold text-white">{title}</h2>
    </div>
  );
};

export default SectionTitle;
