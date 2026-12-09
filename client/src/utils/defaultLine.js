// A cart line for a drink with the standard options, used when a suggestion is added in one tap.
export function defaultLine(product, options) {
  return {
    productId: product.productId,
    name: product.name,
    toppings: [],
    iceLevel: options.defaultIceLevel,
    sugarLevel: options.defaultSugarLevel,
    size: options.defaultSize ?? 'Regular',
    temperature: options.defaultTemperature ?? 'Cold',
    quantity: 1,
    unitPrice: product.price,
    plain: options.noCustomizationCategories?.includes(product.category)
      || options.noCustomizationProducts?.includes(product.name) || false,
    noIce: options.noIceCategories?.includes(product.category) || false,
  };
}
