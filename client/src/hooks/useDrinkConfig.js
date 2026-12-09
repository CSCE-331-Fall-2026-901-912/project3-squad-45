import { useMemo, useState } from 'react';

// State for customizing one drink (toppings, ice, sugar, quantity) and its price.
// Pass an existing cart line as `initial` to edit it.
export function useDrinkConfig(product, options, initial) {
  const [toppings, setToppings] = useState(initial?.toppings ?? []);
  const [iceLevel, setIceLevel] = useState(initial?.iceLevel ?? options.defaultIceLevel);
  const [sugarLevel, setSugarLevel] = useState(initial?.sugarLevel ?? options.defaultSugarLevel);
  const [quantity, setQuantity] = useState(initial?.quantity ?? 1);
  const [size, setSize] = useState(initial?.size ?? options.defaultSize);
  const [temperature, setTemperatureState] = useState(initial?.temperature ?? options.defaultTemperature);
  // Plain items (water, food) have no choices; slush has everything but ice.
  const plain = options.noCustomizationCategories?.includes(product.category)
    || options.noCustomizationProducts?.includes(product.name) || false;
  const noIce = plain || options.noIceCategories?.includes(product.category) || false;
  const canBeHot = product.category !== options.coldOnlyCategory;
  const isHot = temperature === 'Hot';
  const temperatures = options.temperatures.filter((value) => value !== 'Hot' || canBeHot);

  const setTemperature = (value) => {
    // Re-tapping the current choice must not reset the chosen ice level.
    if (value === temperature) return;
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
      plain,
      noIce,
    }),
    [product, toppings, iceLevel, sugarLevel, size, temperature, quantity, unitPrice, plain, noIce],
  );

  return {
    toppings, iceLevel, sugarLevel, quantity, unitPrice, line,
    size, temperature, temperatures, isHot, plain, noIce,
    toggleTopping, setIceLevel, setSugarLevel, setSize, setTemperature, changeQuantity,
    atToppingLimit: toppings.length >= options.maxToppings,
  };
}
