import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface Props {
  label: string;
  image: string;
  to: string;
}

const CategoryCircle = ({ label, image, to }: Props) => {
  return (
    <Link to={to} className="flex flex-col items-center gap-2 md:gap-3 group flex-shrink-0">
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden border-3 border-primary/30 group-hover:border-primary transition-all shadow-md group-hover:shadow-lg"
      >
        <img src={image} alt={label} className="w-full h-full object-cover" />
      </motion.div>
      <span className="text-xs md:text-sm font-medium text-foreground text-center group-hover:text-primary transition-colors">
        {label}
      </span>
    </Link>
  );
};

export default CategoryCircle;
