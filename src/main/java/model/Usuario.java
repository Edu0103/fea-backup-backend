package model;

import java.sql.Date;

public class Usuario {
    private int idUsuario;
    private String nome;
    private String email;
    private String cpf;
    private Date dataNasc;
    private String senha;
    private String endereco;
    private int quantMoedas;

    public Usuario() {}

    public Usuario(int idUsuario, String nome, String email, String cpf, Date dataNasc, String senha, String endereco, int quantMoedas) {
        this.idUsuario = idUsuario;
        this.nome = nome;
        this.email = email;
        this.cpf = cpf;
        this.dataNasc = dataNasc;
        this.senha = senha;
        this.endereco = endereco;
        this.quantMoedas = quantMoedas;
    }

    public int getIdUsuario() { return idUsuario; }
    public void setIdUsuario(int idUsuario) { this.idUsuario = idUsuario; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getCpf() { return cpf; }
    public void setCpf(String cpf) { this.cpf = cpf; }
    public Date getDataNasc() { return dataNasc; }
    public void setDataNasc(Date dataNasc) { this.dataNasc = dataNasc; }
    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }
    public String getEndereco() { return endereco; }
    public void setEndereco(String endereco) { this.endereco = endereco; }
    public int getQuantMoedas() { return quantMoedas; }
    public void setQuantMoedas(int quantMoedas) { this.quantMoedas = quantMoedas; }
}