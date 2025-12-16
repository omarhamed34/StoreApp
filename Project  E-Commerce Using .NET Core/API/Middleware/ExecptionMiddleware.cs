using System.Threading.Tasks;

namespace API.Middleware
{
    public class ExecptionMiddleware
    {
        private readonly RequestDelegate _next; 
        private readonly ILogger<ExecptionMiddleware> _logger;
        private readonly IHostEnvironment _env; 
        public ExecptionMiddleware(RequestDelegate next, ILogger<ExecptionMiddleware> logger, IHostEnvironment env)
        {
            _env = env;
            _logger = logger;
            _next = next;
        }
        public async Task Invoke(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, ex.Message);
                context.Response.ContentType = "application/json";
                context.Response.StatusCode = StatusCodes.Status500InternalServerError;
                var response = _env.IsDevelopment()
                    ? new Errors.ApiExecption(context.Response.StatusCode, ex.Message, ex.StackTrace?.ToString())
                    : new Errors.ApiExecption(context.Response.StatusCode, "Internal Server Error");
                var options = new System.Text.Json.JsonSerializerOptions { PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase };
                var json = System.Text.Json.JsonSerializer.Serialize(response, options);
                await context.Response.WriteAsync(json);
            }
        }
    }
}
