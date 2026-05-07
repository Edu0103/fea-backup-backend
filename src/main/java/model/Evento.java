package model;

import java.sql.Date;
import java.sql.Time;

public class Evento {
    private int idEvento;
    private String nome;
    private String descricao;
    private Date dataInicio;
    private Date dataFim;
    private Time horaInicio;
    private Time horaFim;
    private String rua;
    private String numeroRua;
    private String cep;
    private String cidade;
    private String bairro;
    private int capacidadeMax;
    private int idUsuarioCriador;

    public Evento() {}

    public Evento(int idEvento, String nome, String descricao, Date dataInicio, Date dataFim, Time horaInicio, Time horaFim, String rua, String numeroRua, String cep, String cidade, String bairro, int capacidadeMax, int idUsuarioCriador) {
        this.idEvento = idEvento;
        this.nome = nome;
        this.descricao = descricao;
        this.dataInicio = dataInicio;
        this.dataFim = dataFim;
        this.horaInicio = horaInicio;
        this.horaFim = horaFim;
        this.rua = rua;
        this.numeroRua = numeroRua;
        this.cep = cep;
        this.cidade = cidade;
        this.bairro = bairro;
        this.capacidadeMax = capacidadeMax;
        this.idUsuarioCriador = idUsuarioCriador;
    }

    public int getIdEvento() { return idEvento; }
    public void setIdEvento(int idEvento) { this.idEvento = idEvento; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
    public Date getDataInicio() { return dataInicio; }
    public void setDataInicio(Date dataInicio) { this.dataInicio = dataInicio; }
    public Date getDataFim() { return dataFim; }
    public void setDataFim(Date dataFim) { this.dataFim = dataFim; }
    public Time getHoraInicio() { return horaInicio; }
    public void setHoraInicio(Time horaInicio) { this.horaInicio = horaInicio; }
    public Time getHoraFim() { return horaFim; }
    public void setHoraFim(Time horaFim) { this.horaFim = horaFim; }
    public String getRua() { return rua; }
    public void setRua(String rua) { this.rua = rua; }
    public String getNumeroRua() { return numeroRua; }
    public void setNumeroRua(String numeroRua) { this.numeroRua = numeroRua; }
    public String getCep() { return cep; }
    public void setCep(String cep) { this.cep = cep; }
    public String getCidade() { return cidade; }
    public void setCidade(String cidade) { this.cidade = cidade; }
    public String getBairro() { return bairro; }
    public void setBairro(String bairro) { this.bairro = bairro; }
    public int getCapacidadeMax() { return capacidadeMax; }
    public void setCapacidadeMax(int capacidadeMax) { this.capacidadeMax = capacidadeMax; }
    public int getIdUsuarioCriador() { return idUsuarioCriador; }
    public void setIdUsuarioCriador(int idUsuarioCriador) { this.idUsuarioCriador = idUsuarioCriador; }
}