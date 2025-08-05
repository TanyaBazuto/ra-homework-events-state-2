import '../productCards.css';

const IconSwitch = ({ icon, onSwitch }) => {
  return (
    <button className="icon-switch" onClick={onSwitch}>
      <span className={`material-icons ${icon}`}>{icon}</span>
    </button>
  );
};

export default IconSwitch;