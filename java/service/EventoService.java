package service;

import java.util.Scanner;
import java.sql.Date;
import java.sql.Time;
import java.io.File;
import java.util.List;
import dao.EventoDAO;
import dao.UsuarioDAO;
import model.Evento;
import model.Usuario;
import spark.Request;
import spark.Response;

public class EventoService {

	private EventoDAO eventoDAO = new EventoDAO();
	private String form;
	
	private final int FORM_INSERT = 1;
	private final int FORM_DETAIL = 2;

	public EventoService() {
		makeForm();
	}

	public void makeForm() {
		makeForm(FORM_INSERT, new Evento(), "nome");
	}

	public void makeForm(String orderBy) {
		makeForm(FORM_INSERT, new Evento(), orderBy);
	}

	public void makeForm(int tipo, Evento evento, String orderBy) {
	    String baseDir = System.getProperty("user.dir");
	    String nomeArquivo = baseDir + "\\src\\test\\resources\\front-end\\Codigo\\public\\modulos\\criaEvento\\evento.html";
	    form = "";
		try {
			Scanner entrada = new Scanner(new File(nomeArquivo));
			while(entrada.hasNext()){
				form += (entrada.nextLine() + "\n");
			}
			entrada.close();
		} catch (Exception e) { 
			System.out.println("Erro ao ler HTML: " + e.getMessage()); 
		}
	}
	
	public Object insert(Request request, Response response) {
		try {
            // Verifica se está logado antes de criar o evento
            Integer idLogado = request.session().attribute("id_usuario_logado");
            if (idLogado == null) {
                return "Erro: Você precisa fazer login para criar um evento.";
            }

			String nome = request.queryParams("nome");
			String descricao = request.queryParams("descricao");
			String rua = request.queryParams("rua");
			String numeroRua = request.queryParams("numeroRua");
			String cep = request.queryParams("cep");
			String cidade = request.queryParams("cidade");
			String bairro = request.queryParams("bairro");
			
			int capacidadeMax = Integer.parseInt(request.queryParams("capacidadeMax") != null ? request.queryParams("capacidadeMax") : "0");

			Date dataInicio = Date.valueOf(request.queryParams("dataInicio"));
			Date dataFim = Date.valueOf(request.queryParams("dataFim"));
			Time horaInicio = Time.valueOf(request.queryParams("horaInicio") + ":00");
			Time horaFim = Time.valueOf(request.queryParams("horaFim") + ":00");
			
            // O criador agora é garantidamente a pessoa que está logada!
			Evento evento = new Evento(-1, nome, descricao, dataInicio, dataFim, horaInicio, horaFim, rua, numeroRua, cep, cidade, bairro, capacidadeMax, idLogado);
			
			if(eventoDAO.insert(evento)) {
				response.redirect("/home"); 
				return null;
			} else {
				return "Erro ao cadastrar evento.";
			}
		} catch (Exception e) {
			return "Erro nos dados: " + e.getMessage();
		}
	}

	public Object get(Request request, Response response) {
		int id = Integer.parseInt(request.params(":id"));		
		Evento ev = eventoDAO.get(id);
		
		if (ev == null) return "Evento não encontrado.";

        // Puxa os dados da sessão
        Integer idLogado = request.session().attribute("id_usuario_logado");
        if (idLogado == null) {
            response.redirect("/modulos/login/login.html");
            return null;
        }
		UsuarioDAO uDAO = new UsuarioDAO();
		Usuario usuarioLogado = uDAO.get(idLogado);

		String baseDir = System.getProperty("user.dir");
		String caminho = baseDir + "\\src\\test\\resources\\front-end\\Codigo\\public\\modulos\\evento\\evento.html";
		String html = "";
		try {
			Scanner entrada = new Scanner(new File(caminho));
			while(entrada.hasNext()) html += (entrada.nextLine() + "\n");
			entrada.close();
		} catch (Exception e) { return "Erro ao ler HTML: " + e.getMessage(); }

		String botoesCriador = "";
		if (usuarioLogado.getIdUsuario() == ev.getIdUsuarioCriador()) {
			botoesCriador = 
				"<div class='d-flex gap-2'>" +
				"  <a href='/evento/editar/" + ev.getIdEvento() + "' class='btn btn-warning'>" +
				"    <i class='bi bi-pencil'></i> Editar" +
				"  </a>" +
				"  <a href='/evento/delete/" + ev.getIdEvento() + "' class='btn btn-danger' " +
				"     onclick=\"return confirm('Deseja excluir?')\">" +
				"    <i class='bi bi-trash'></i> Excluir" +
				"  </a>" +
				"</div>";
		}

		String foto = "https://api.dicebear.com/7.x/avataaars/svg?seed=" + usuarioLogado.getNome().replace(" ", "");
		
		html = html.replace("<ACOES-CRIADOR>", botoesCriador)
				   .replace("<USUARIO-NERDCOINS>", String.valueOf(usuarioLogado.getQuantMoedas()))
				   .replace("<USUARIO-FOTO>", foto)
				   .replace("<EVENTO-NOME>", ev.getNome())
				   .replace("<EVENTO-DATA>", ev.getDataInicio().toString())
				   .replace("<EVENTO-HORARIO>", ev.getHoraInicio().toString())
				   .replace("<EVENTO-LOCAL>", ev.getRua() + ", " + ev.getNumeroRua() + " - " + ev.getCidade())
				   .replace("<EVENTO-PRECO>", "Grátis")
				   .replace("<EVENTO-DESCRICAO>", ev.getDescricao());

		return html;
	}

	public Object getEditar(Request request, Response response) {
	    int id = Integer.parseInt(request.params(":id"));
	    Evento ev = eventoDAO.get(id);

	    if (ev == null) return "Evento não encontrado.";

        Integer idLogado = request.session().attribute("id_usuario_logado");
        if (idLogado == null || idLogado != ev.getIdUsuarioCriador()) {
            return "Acesso Negado: Você não é o dono deste evento ou não está logado.";
        }

	    String baseDir = System.getProperty("user.dir");
	    String caminho = baseDir + "\\src\\test\\resources\\front-end\\Codigo\\public\\modulos\\criaEvento\\evento.html";
	    String html = "";
	    try {
	        Scanner entrada = new Scanner(new File(caminho));
	        while(entrada.hasNext()) html += (entrada.nextLine() + "\n");
	        entrada.close();
	    } catch (Exception e) { return "Erro ao carregar formulário: " + e.getMessage(); }

	    String nome = ev.getNome() != null ? ev.getNome().replace("'", "\\'") : "";
	    String desc = ev.getDescricao() != null ? ev.getDescricao().replace("\n", "\\n").replace("\r", "").replace("'", "\\'") : "";

	    String script = "<script>\n" +
	        "  document.addEventListener('DOMContentLoaded', function() {\n" +
	        "    let form = document.querySelector('form');\n" +
	        "    if(form) {\n" +
	        "      form.action = '/evento/update';\n" + 
	        "      form.insertAdjacentHTML('beforeend', '<input type=\"hidden\" name=\"idEvento\" value=\"" + ev.getIdEvento() + "\">');\n" +
	        "    }\n" +
	        "    try { document.querySelector('[name=\"nome\"]').value = '" + nome + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"descricao\"]').value = '" + desc + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"dataInicio\"]').value = '" + ev.getDataInicio() + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"dataFim\"]').value = '" + ev.getDataFim() + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"horaInicio\"]').value = '" + ev.getHoraInicio().toString().substring(0, 5) + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"horaFim\"]').value = '" + ev.getHoraFim().toString().substring(0, 5) + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"rua\"]').value = '" + ev.getRua() + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"numeroRua\"]').value = '" + ev.getNumeroRua() + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"cep\"]').value = '" + ev.getCep() + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"cidade\"]').value = '" + ev.getCidade() + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"bairro\"]').value = '" + ev.getBairro() + "'; } catch(e){}\n" +
	        "    try { document.querySelector('[name=\"capacidadeMax\"]').value = '" + ev.getCapacidadeMax() + "'; } catch(e){}\n" +
	        "  });\n" +
	        "</script>\n</body>";

	    html = html.replace("</body>", script);

	    return html;
	}

	public Object update(Request request, Response response) {
	    try {
	        int id = Integer.parseInt(request.queryParams("idEvento"));
	        Evento evExistente = eventoDAO.get(id);
	        if (evExistente == null) return "Evento não encontrado.";

	        String nome = request.queryParams("nome");
	        String descricao = request.queryParams("descricao");
	        String rua = request.queryParams("rua");
	        String numeroRua = request.queryParams("numeroRua");
	        String cep = request.queryParams("cep");
	        String cidade = request.queryParams("cidade");
	        String bairro = request.queryParams("bairro");
	        int capacidadeMax = Integer.parseInt(request.queryParams("capacidadeMax") != null ? request.queryParams("capacidadeMax") : "0");

	        Date dataInicio = Date.valueOf(request.queryParams("dataInicio"));
	        Date dataFim = Date.valueOf(request.queryParams("dataFim"));
	        String hI = request.queryParams("horaInicio");
	        String hF = request.queryParams("horaFim");
	        Time horaInicio = Time.valueOf(hI.length() == 5 ? hI + ":00" : hI);
	        Time horaFim = Time.valueOf(hF.length() == 5 ? hF + ":00" : hF);

	        Evento eventoAtualizado = new Evento(id, nome, descricao, dataInicio, dataFim, horaInicio, horaFim, rua, numeroRua, cep, cidade, bairro, capacidadeMax, evExistente.getIdUsuarioCriador());

	        if(eventoDAO.update(eventoAtualizado)) {
	            response.redirect("/evento/" + id); 
	            return null;
	        } else {
	            return "Erro ao atualizar evento no banco.";
	        }
	    } catch (Exception e) {
	        return "Erro nos dados: " + e.getMessage();
	    }
	}

	public Object getAll(Request request, Response response) {
		String orderBy = request.params(":orderby") != null ? request.params(":orderby") : "nome";
		makeForm(orderBy);
		response.header("Content-Type", "text/html");
		return form;
	}			

	public Object delete(Request request, Response response) {
		int id = Integer.parseInt(request.params(":id"));
		if (eventoDAO.delete(id)) {
			response.redirect("/home");
			return null;
		}
		return "Erro ao excluir.";
	}
}