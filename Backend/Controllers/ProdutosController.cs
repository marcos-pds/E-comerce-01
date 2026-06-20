using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProdutosController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetProdutos()
        {
            // Criando uma lista anônima simulando dados do banco de dados
            var produtos = new List<object>
            {
                new { Id = 1, Nome = "Teclado Mecânico RGB", Preco = 299.90, Status = "success", StatusTexto = "Em Estoque" },
                new { Id = 2, Nome = "Mouse Gamer Wireless", Preco = 189.00, Status = "danger", StatusTexto = "Esgotado" },
                new { Id = 3, Nome = "Monitor 144Hz IPS", Preco = 1299.00, Status = "warning", StatusTexto = "Poucas Unidades" }
            };

            return Ok(produtos);
        }
    }
}