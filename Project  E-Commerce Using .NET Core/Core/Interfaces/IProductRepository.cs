using Core.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interfaces
{
    public interface IProductRepository
    {
        public Task<IReadOnlyList<Product>> GetAllProductsAsync();
        public Task<IReadOnlyList<ProductBrand>> GetAllProductBrandsAsync();
        public Task<IReadOnlyList<ProductType>> GetAllProductTypesAsync();
        
        public Task<Product> GetProductByIdAsync(int id);
        
    }
}
