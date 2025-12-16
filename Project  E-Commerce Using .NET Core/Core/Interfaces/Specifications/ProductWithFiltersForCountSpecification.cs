using Core.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interfaces.Specifications
{
    public class ProductWithFiltersForCountSpecification : BaseSpecification<Product>
    {
        public ProductWithFiltersForCountSpecification(ProductSpecParams productSpec) : base
            
            (p => 
            (string.IsNullOrEmpty(productSpec.Search)||p.Name.ToLower().Contains(productSpec.Search)) &&    
            (!productSpec.BrandId.HasValue || p.ProductBrandId == productSpec.BrandId) &&
            (!productSpec.TypeId.HasValue || p.ProductTypeId == productSpec.TypeId))
        {
        }
    }
}
