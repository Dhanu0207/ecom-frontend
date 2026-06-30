const StatsCard = ({
  title,
  value,
  icon,
  color,
}) => {
  return (
    <div
      className="
      rounded-3xl
      bg-white/10
      backdrop-blur-xl
      border
      border-white/20
      p-6
      shadow-xl
      hover:scale-105
      transition-all
      duration-300
    "
    >
      <div className="flex justify-between items-center">

        <div>

          <h3 className="text-gray-300 text-sm">

            {title}

          </h3>

          <h1 className="text-4xl font-bold text-white mt-3">

            {value}

          </h1>

        </div>

        <div
          className={`
          h-16
          w-16
          rounded-2xl
          flex
          justify-center
          items-center
          text-3xl
          ${color}
        `}
        >
          {icon}
        </div>

      </div>
    </div>
  );
};

export default StatsCard;