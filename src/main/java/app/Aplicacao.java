package app;

import static spark.Spark.*;
import service.UsuarioService;
import service.EventoService;

public class Aplicacao {
    private static UsuarioService usuarioService = new UsuarioService();
    private static EventoService eventoService = new EventoService();

    public static void main(String[] args) {
        port(4576);
        staticFiles.externalLocation(System.getProperty("user.dir") + "\\src\\test\\resources\\front-end\\Codigo\\public");

        get("/home", (req, res) -> usuarioService.getHome(req, res));
        get("/perfil", (req, res) -> usuarioService.getPerfil(req, res));
        get("/perfil/delete/:id", (req, res) -> usuarioService.deletePerfil(req, res));
        
        post("/usuario/insert", (req, res) -> usuarioService.insert(req, res));
        post("/login", (req, res) -> usuarioService.login(req, res));
        post("/perfil/update", (req, res) -> usuarioService.update(req, res));

        post("/evento/insert", (req, res) -> eventoService.insert(req, res));
        get("/evento/detalhe/:id", (req, res) -> eventoService.get(req, res));
        get("/evento/:id", (req, res) -> eventoService.get(req, res));
        get("/evento/delete/:id", (req, res) -> eventoService.delete(req, res));
        get("/evento/editar/:id", (req, res) -> eventoService.getEditar(req, res));
        post("/evento/update", (req, res) -> eventoService.update(req, res));
        get("/evento/editar/:id", (req, res) -> eventoService.getEditar(req, res));
        post("/evento/update", (req, res) -> eventoService.update(req, res));
        
        System.out.println("Servidor rodando em: http://localhost:4576");
    }
}