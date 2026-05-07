package service;

import java.util.Scanner;
import java.sql.Date;
import java.io.File;
import java.util.List;
import dao.UsuarioDAO;
import dao.EventoDAO;
import model.Usuario;
import model.Evento;
import spark.Request;
import spark.Response;

public class UsuarioService {
	private UsuarioDAO usuarioDAO = new UsuarioDAO();
	private EventoDAO eventoDAO = new EventoDAO();
	private String form;
	
	public UsuarioService() {
		makeForm();
	}

	public void makeForm() {
		String baseDir = System.getProperty("user.dir");
		String nomeArquivo = baseDir + "\\src\\test\\resources\\front-end\\Codigo\\public\\modulos\\login\\login.html";
		form = "";
		try {
			Scanner entrada = new Scanner(new File(nomeArquivo));
			while(entrada.hasNext()){
				form += (entrada.nextLine() + "\n");
			}
			entrada.close();
		} catch (Exception e) { 
			System.err.println("Erro ao ler HTML de login: " + e.getMessage()); 
		}
	}
	
	public Object login(Request request, Response response) {
	    String email = request.queryParams("username"); 
	    String senha = request.queryParams("password");
	    Usuario usuario = usuarioDAO.autenticar(email, senha);
	    
	    if (usuario != null) {
            request.session(true).attribute("id_usuario_logado", usuario.getIdUsuario());
	        response.redirect("/home");
	        return null;
	    } else {
	        makeForm();
	        return form.replaceFirst("<input type=\"hidden\" id=\"msg\" name=\"msg\" value=\"\">", 
	                                "<input type=\"hidden\" id=\"msg\" name=\"msg\" value=\"Usuário ou senha incorretos!\">");
	    }
	}

	public Object getHome(Request request, Response response) {
        Integer idLogado = request.session().attribute("id_usuario_logado");
        if (idLogado == null) {
            response.redirect("/modulos/login/login.html");
            return null;
        }
        
        Usuario u = usuarioDAO.get(idLogado);

	    String baseDir = System.getProperty("user.dir");
	    String caminho = baseDir + "\\src\\test\\resources\\front-end\\Codigo\\public\\modulos\\index\\index.html";
	    String html = "";
	    try {
	        Scanner entrada = new Scanner(new File(caminho));
	        while(entrada.hasNext()) html += (entrada.nextLine() + "\n");
	        entrada.close();
	    } catch (Exception e) { return "Erro ao ler index: " + e.getMessage(); }

	    List<Evento> eventos = eventoDAO.get();
	    String cardsEventos = "";

	    for (Evento ev : eventos) {
            // ---> AQUI ESTÁ A SUA ALTERAÇÃO COM O w-100 <---
	        cardsEventos += 
	            "<div class='col-lg-4 col-md-6 mb-4 w-100'>" + 
	            "  <div class='card h-100 bg-dark border-secondary text-white shadow-sm'>" +
	            "    <div class='text-center p-3' style='background: #111; height: 150px; display: flex; align-items: center; justify-content: center;'>" +
	            "      <img src='../../assets/images/logo.png' style='max-height: 100%; max-width: 100%; object-fit: contain;'>" +
	            "    </div>" +
	            "    <div class='card-body d-flex flex-column'>" +
	            "      <h4 class='card-title cor2'>" + ev.getNome() + "</h4>" +
	            "      <p class='card-text small text-muted flex-grow-1' style='overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;'>" + ev.getDescricao() + "</p>" +
	            "      <div class='mb-3'>" +
	            "        <span class='badge bg-info text-dark'>" + ev.getCidade() + "</span>" +
	            "      </div>" +
	            "      <div class='d-flex justify-content-between align-items-center mt-auto'>" +
	            "        <span class='cor1 fw-bold'>Grátis</span>" +
	            "        <a href='/evento/detalhe/" + ev.getIdEvento() + "' class='btn btn-sm btn-outline-info rounded-pill px-3'>Detalhes</a>" +
	            "      </div>" +
	            "    </div>" +
	            "  </div>" +
	            "</div>";
	    }
	    
	    if(eventos.isEmpty()) cardsEventos = "<p class='text-center'>Nenhum evento cadastrado no momento.</p>";

	    String foto = "https://api.dicebear.com/7.x/avataaars/svg?seed=" + u.getNome().replace(" ", "");
	    html = html.replace("<USUARIO-NOME>", u.getNome())
	               .replace("<USUARIO-LOGIN>", u.getEmail().split("@")[0])
	               .replace("<USUARIO-NERDCOINS>", String.valueOf(u.getQuantMoedas()))
	               .replace("<USUARIO-FOTO>", foto)
	               .replace("<LISTAR-EVENTOS-HOME>", cardsEventos);

	    return html;
	}
	
	public Object getPerfil(Request request, Response response) {
        Integer idLogado = request.session().attribute("id_usuario_logado");
        if (idLogado == null) {
            response.redirect("/modulos/login/login.html");
            return null;
        }
        Usuario u = usuarioDAO.get(idLogado);

	    String baseDir = System.getProperty("user.dir");
	    String caminho = baseDir + "\\src\\test\\resources\\front-end\\Codigo\\public\\modulos\\perfil\\perfil.html";
	    String perfilHTML = "";
	    try {
	        Scanner entrada = new Scanner(new File(caminho));
	        while(entrada.hasNext()) perfilHTML += (entrada.nextLine() + "\n");
	        entrada.close();
	    } catch (Exception e) { return "Erro ao ler HTML: " + e.getMessage(); }
	    
	    String foto = "https://api.dicebear.com/7.x/avataaars/svg?seed=" + u.getNome().replace(" ", "");
	    int idade = (u.getDataNasc() != null) ? java.time.Period.between(u.getDataNasc().toLocalDate(), java.time.LocalDate.now()).getYears() : 0;

	    perfilHTML = perfilHTML.replace("<USUARIO-ID>", String.valueOf(u.getIdUsuario()))
	               .replace("<USUARIO-NOME>", u.getNome())
	               .replace("<USUARIO-EMAIL>", u.getEmail())
	               .replace("<USUARIO-IDADE>", String.valueOf(idade))
	               .replace("<USUARIO-ENDERECO>", u.getEndereco())
	               .replace("<USUARIO-NERDCOINS>", String.valueOf(u.getQuantMoedas()))
	               .replace("<USUARIO-FOTO>", foto);
	               
	    return perfilHTML;
	}

	public Object update(Request request, Response response) {
	    int id = Integer.parseInt(request.queryParams("id"));
	    Usuario u = usuarioDAO.get(id);
	    if (u != null) {
	        u.setNome(request.queryParams("nome"));
	        u.setEmail(request.queryParams("email"));
	        u.setEndereco(request.queryParams("endereco"));
	        usuarioDAO.update(u);
	    }
	    response.redirect("/perfil");
	    return null;
	}

	public Object insert(Request request, Response response) {
		Usuario u = new Usuario(-1, request.queryParams("nome"), request.queryParams("email"), 
		            request.queryParams("cpf"), Date.valueOf(request.queryParams("dataNasc")), 
		            request.queryParams("senha"), request.queryParams("endereco"), 0);
		
		if(usuarioDAO.insert(u)) {
			response.redirect("/modulos/login/login.html");
		} else {
			response.status(500);
			return "Erro ao cadastrar usuário.";
		}
		return null;
	}
	
	public Object deletePerfil(Request request, Response response) {
	    int id = Integer.parseInt(request.params(":id"));
	    try {
	        if (usuarioDAO.delete(id)) {
                request.session().removeAttribute("id_usuario_logado");
	            response.redirect("/modulos/login/login.html");
	        } else {
	            response.status(404);
	            return "Usuário não encontrado.";
	        }
	    } catch (Exception e) {
	        return "Erro: Apague seus eventos criados primeiro.";
	    }
	    return null;
	}
}