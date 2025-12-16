using API.Dto;
using API.Helpers;
using AutoMapper;
using Core.Entities;
using Core.Interfaces;
using Core.Interfaces.Specifications;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{

    public class ProductController : BaseApiController
    {
        private readonly IProductRepository _productRepository;
        private readonly IGenericRepository<Product> _productGenericRepo;
        private readonly IGenericRepository<ProductBrand> _productBrandGenericRepo;
        private readonly IGenericRepository<ProductType> _productTypeGenericRepo;
        private readonly IMapper _mapper;
        private readonly IWebHostEnvironment _env;
        public ProductController(IProductRepository productRepository,
            IGenericRepository<Product> productGenericRepo,
            IGenericRepository<ProductBrand> productBrandGenericRepo,
            IGenericRepository<ProductType> productTypeGenericRepo,
            IMapper mapper,
            IWebHostEnvironment env)
        {
            _productRepository = productRepository;
            _productGenericRepo = productGenericRepo;
            _productBrandGenericRepo = productBrandGenericRepo;
            _productTypeGenericRepo = productTypeGenericRepo;
            _mapper = mapper;
            _env = env;
        }
        private async Task<string> SaveProductImageAsync(IFormFile picture)
        {
            if (picture == null || picture.Length == 0)
                return null;

            var uploads = Path.Combine(_env.WebRootPath, "assets/images/products");
            if (!Directory.Exists(uploads))
                Directory.CreateDirectory(uploads);

            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(picture.FileName);
            var filePath = Path.Combine(uploads, fileName);

            using var stream = new FileStream(filePath, FileMode.Create);
            await picture.CopyToAsync(stream);

            return $"assets/images/products/{fileName}";
        }
        [HttpPost("[action]")]
        public async Task<IActionResult> CreateProduct([FromBody] ProductToCreateDto productToCreateDto)
        {
            var product = _mapper.Map<ProductToCreateDto, Product>(productToCreateDto);
            var createdProduct = await _productGenericRepo.AddAsync(product);
            return CreatedAtAction(nameof(GetProduct), new { id = createdProduct.Id }, _mapper.Map<Product, ProductToReturnDto>(createdProduct));
        }

        [HttpGet("[action]")]
        public async Task<ActionResult<Pagination<ProductToReturnDto>>> GetProducts([FromQuery] ProductSpecParams productParams)
        {
            var spec = new ProductithTypesAndBrandsSpecification(productParams);
            var countSpec = new ProductWithFiltersForCountSpecification(productParams);
            var totalItems = await _productGenericRepo.CountAsync(countSpec);
            var products = await _productGenericRepo.ListAsync(spec);
            var data = _mapper.Map<IReadOnlyList<Product>, IReadOnlyList<ProductToReturnDto>>(products);
            return Ok(new Pagination<ProductToReturnDto>(productParams.PageIndex, productParams.PageSize, totalItems, data));
        }
        [HttpGet(("[action]/{id}"))]
        public async Task<IActionResult> GetProduct(int id)
        {
            var spec = new ProductithTypesAndBrandsSpecification(id);
            var product = await _productGenericRepo.GetEntityWithSpecAsync(spec);
            if (product == null)
            {
                return NotFound();
            }
            return Ok(_mapper.Map<Product, ProductToReturnDto>(product));
        }
        [HttpGet("[action]")]
        public async Task<IActionResult> GetProductBrands()
        {

            return Ok(await _productBrandGenericRepo.ListAllAsync());
        }
        [HttpGet("[action]")]
        public async Task<IActionResult> GetProductTypes()
        {

            return Ok(await _productTypeGenericRepo.ListAllAsync());
        }
       
        [HttpPut("[action]/{id}")]
        public async Task<IActionResult> UpdateProduct(int id, [FromBody] ProductToUpdateDto productToUpdateDto)
        {
            var product = await _productGenericRepo.GetByIdAsync(id);
            if (product == null)
            {
                return NotFound();
            }
            _mapper.Map(productToUpdateDto, product);
            await _productGenericRepo.UpdateAsync(product);
            return NoContent();
        }
        [HttpDelete("[action]/{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var product = await _productGenericRepo.GetByIdAsync(id);
            if (product == null)
            {
                return NotFound();
            }
            await _productGenericRepo.DeleteAsync(product);
            return NoContent();
        }
    }
}