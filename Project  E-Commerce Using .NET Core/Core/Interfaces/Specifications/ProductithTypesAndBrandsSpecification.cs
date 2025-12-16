using Core.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interfaces.Specifications
{
    public class ProductithTypesAndBrandsSpecification : BaseSpecification<Product>
    {
        public ProductithTypesAndBrandsSpecification(ProductSpecParams productSpec) :base
            (p=>
             (string.IsNullOrEmpty(productSpec.Search) || p.Name.ToLower().Contains(productSpec.Search)) &&
            (!productSpec.BrandId.HasValue||p.ProductBrandId== productSpec.BrandId) &&
            (!productSpec.TypeId.HasValue||p.ProductTypeId== productSpec.TypeId))
        {
            AddIncludes(p => p.Brand);
            AddIncludes(p => p.Type);
            AddOrderBy(p=>p.Name);
            ApplyPaging((productSpec.PageIndex - 1) * productSpec.PageSize, productSpec.PageSize);
            if (!string.IsNullOrEmpty(productSpec.Sort))
            {
                switch (productSpec.Sort)
                {
                    case "priceAsc":
                        AddOrderBy(p => p.Price);
                        break;
                    case "priceDesc":
                        AddOrderByDescending(p => p.Price);
                        break;
                    default:
                        AddOrderBy(p => p.Name);
                        break;
                }
            }
        }
        public ProductithTypesAndBrandsSpecification(int id): base(p => p.Id == id)
        {
            AddIncludes(p => p.Brand);
            AddIncludes(p => p.Type);
        }
    }
}
