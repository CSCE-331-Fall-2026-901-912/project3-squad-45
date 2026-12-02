import { useMemo, useState } from 'react';

// State for customizing one drink (toppings, ice, sugar, quantity) and its price.
export function useDrinkConfig(product, options) {
  const [toppings, setToppings] = useState([]);
  const [iceLevel, setIceLevel] = useState(options.defaultIceLevel);
  const [sugarLevel, setSugarLevel] = useState(options.defaultSugarLevel);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState(options.defaultSize);
  const [temperature, setTemperatureState] = useState(options.defaultTemperature);
  const canBeHot = product.category !== options.coldOnlyCategory;
  const isHot = temperature === 'Hot';

  const setTemperature = (value) => {
    setTemperatureState(value);
    if (value === 'Hot') setIceLevel('None');
    else setIceLevel(options.defaultIceLevel);
  };

  const toggleTopping = (name) =>
    setToppings((current) => {
      if (current.includes(name)) return current.filter((topping) => topping !== name);
      return current.length < options.maxToppings ? [...current, name] : current;
    });

  const sizeUpcharge = options.sizes.find((entry) => entry.value === size)?.upcharge ?? 0;
  const unitPrice = product.price + sizeUpcharge + toppings.length * options.toppingPrice;
  const changeQuantity = (delta) =>
    setQuantity((current) => Math.min(options.maxQuantity, Math.max(1, current + delta)));

  const line = useMemo(
    () => ({
      productId: product.productId,
      name: product.name,
      toppings,
      iceLevel,
      sugarLevel,
      size,
      temperature,
      quantity,
      unitPrice,
    }),
    [product, toppings, iceLevel, sugarLevel, size, temperature, quantity, unitPrice],
  );

  return {
    toppings, iceLevel, sugarLevel, quantity, unitPrice, line,
    size, temperature, isHot, canBeHot,
    toggleTopping, setIceLevel, setSugarLevel, setSize, setTemperature, changeQuantity,
    atToppingLimit: toppings.length >= options.maxToppings,
  };
}
