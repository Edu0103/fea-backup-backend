package model;

import java.sql.Timestamp;

public class Pedido {
    private int idPedido;
    private String status;
    private double valorTotal;
    private Timestamp dataCompra;
    private int idUsuario;

    public Pedido() {}

    public Pedido(int idPedido, String status, double valorTotal, Timestamp dataCompra, int idUsuario) {
        this.idPedido = idPedido;
        this.status = status;
        this.valorTotal = valorTotal;
        this.dataCompra = dataCompra;
        this.idUsuario = idUsuario;
    }

    public int getIdPedido() { return idPedido; }
    public void setIdPedido(int idPedido) { this.idPedido = idPedido; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public double getValorTotal() { return valorTotal; }
    public void setValorTotal(double valorTotal) { this.valorTotal = valorTotal; }
    public Timestamp getDataCompra() { return dataCompra; }
    public void setDataCompra(Timestamp dataCompra) { this.dataCompra = dataCompra; }
    public int getIdUsuario() { return idUsuario; }
    public void setIdUsuario(int idUsuario) { this.idUsuario = idUsuario; }
}