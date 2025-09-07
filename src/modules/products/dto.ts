export const getProductsDto = (resault: any[]) => {
  return resault.map((product) => ({
    id: product.id,
    name: product.name,
    price: Number(product.price),
    image: product.image,
    description: product.description,
    closeOrder: product.closeOrder,
    stock: product.stock,
    categoryId: product.categoryId,
    categoryName: product.category.name,
    companyId: product.companyId,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
    deletedAt: product.deletedAt,
    productExtraGroups:
      product.productExtraGroups?.map((peg: any) => ({
        createdAt: peg.createdAt,
        updatedAt: peg.updatedAt,
        deletedAt: peg.deletedAt,
        productId: peg.productId,
        extraGroupId: peg.extraGroupId,
        extraGroup: {
          companyId: peg.extraGroup.companyId,
          id: peg.extraGroup.id,
          name: peg.extraGroup.name,
          createdAt: peg.extraGroup.createdAt,
          updatedAt: peg.extraGroup.updatedAt,
          deletedAt: peg.extraGroup.deletedAt,
          options:
            peg.extraGroup.options?.map((opt: any) => ({
              id: opt.id,
              name: opt.name,
              createdAt: opt.createdAt,
              updatedAt: opt.updatedAt,
              deletedAt: opt.deletedAt,
              extraGroupId: opt.extraGroupId,
              priceAdjustment: opt.priceAdjustment,
            })) || [],
        },
      })) || [],
    recipes:
      product.recipes?.map((rec: any) => ({
        rawMaterial: {
          companyId: rec.rawMaterial.companyId,
          id: rec.rawMaterial.id,
          name: rec.rawMaterial.name,
          stock: rec.rawMaterial.stock,
          createdAt: rec.rawMaterial.createdAt,
          updatedAt: rec.rawMaterial.updatedAt,
          deletedAt: rec.rawMaterial.deletedAt,
          unit: rec.rawMaterial.unit,
        },
        // Add other fields from Recipe if needed
      })) || [],
  }));
};
