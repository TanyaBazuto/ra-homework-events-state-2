import { useState } from 'react';
import IconSwitch from '../IconSwitch/iconSwitch';
import CardsView from '../CardsView/cardsView';
import ListView from '../ListView/listView';
import '../productCards.css';

const products = [
  {
    name: "Nike Metcon 2",
    price: "130",
    color: "red",
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/1.jpg"
  },
  {
    name: "Nike Metcon 2",
    price: "130",
    color: "green",
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/2.jpg"
  },
  {
    name: "Nike Metcon 2",
    price: "130",
    color: "blue",
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/3.jpg"
  },
  {
    name: "Nike Metcon 2",
    price: "130",
    color: "black",
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/4.jpg"
  },
  {
    name: "Nike free run",
    price: "170",
    color: "black",
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/7.jpg"
  },
  {
    name: "Nike Metcon 3",
    price: "150",
    color: "green",
    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/5.jpg"
  }
];

const Store = () => {
  const [layout, setLayout] = useState('cards');

  const handleSwitchLayout = () => {
    setLayout(prevLayout => (prevLayout === 'cards' ? 'list' : 'cards'));
  };

  const icon = layout === 'cards' ? 'view_list' : 'view_module';

  return (
    <div className="store">
      <IconSwitch
        icon={icon}
        onSwitch={handleSwitchLayout}
      />
      {layout === 'cards' ? (
        <CardsView cards={products} />
      ) : (
        <ListView items={products} />
      )}
    </div>
  );
};

export default Store;
