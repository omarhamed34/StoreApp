using API.Dto;
using AutoMapper;
using Core.Entities;

namespace API.Helpers
{
    public class AutoMapperProfile:Profile
    {
        public AutoMapperProfile()
        {
            CreateMap<Product, ProductToReturnDto>()
                .ForMember(b => b.ProductBrand, o => o.MapFrom(s => s.Brand.Name))
                .ForMember(t => t.ProductType, o => o.MapFrom(s => s.Type.Name))
                .ForMember(p=>p.PictureUrl,o=>o.MapFrom<ProductPictureUrlReslover>());
            CreateMap<ProductToCreateDto, Product>().ReverseMap();
            CreateMap<ProductToUpdateDto, Product>().ReverseMap();  

        }
    }
}
