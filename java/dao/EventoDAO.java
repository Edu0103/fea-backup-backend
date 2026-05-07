package dao;

import model.Evento;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Date;
import java.sql.Time;
import java.util.ArrayList;
import java.util.List;

public class EventoDAO extends DAO {	
	public EventoDAO() {
		super();
		conectar();
	}
	
	@Override
	public void finalize() {
		close();
	}
	
	public boolean insert(Evento evento) {
		boolean status = false;
		try {
			String sql = "INSERT INTO evento (nome, descricao, rua, numero_rua, cep, cidade, bairro, capacidade_max, id_usuario_criador, data_inicio, data_fim, hora_inicio, hora_fim) "
			           + "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);";
			
			PreparedStatement st = conexao.prepareStatement(sql);
			st.setString(1, evento.getNome());
			st.setString(2, evento.getDescricao());
			st.setString(3, evento.getRua());
			st.setString(4, evento.getNumeroRua());
			st.setString(5, evento.getCep());
			st.setString(6, evento.getCidade());
			st.setString(7, evento.getBairro());
			st.setInt(8, evento.getCapacidadeMax());
			st.setInt(9, evento.getIdUsuarioCriador());
			st.setDate(10, evento.getDataInicio());
			st.setDate(11, evento.getDataFim());
			st.setTime(12, evento.getHoraInicio());
			st.setTime(13, evento.getHoraFim());
			
			st.executeUpdate();
			st.close();
			status = true;
		} catch (SQLException u) {  
			throw new RuntimeException(u);
		}
		return status;
	}

	public Evento get(int id) {
		Evento evento = null;
		
		try {
			Statement st = conexao.createStatement(ResultSet.TYPE_SCROLL_INSENSITIVE, ResultSet.CONCUR_READ_ONLY);
			String sql = "SELECT * FROM evento WHERE id_evento=" + id;
			ResultSet rs = st.executeQuery(sql);    
			if(rs.next()){            
				evento = new Evento(
					rs.getInt("id_evento"),
					rs.getString("nome"),
					rs.getString("descricao"),
					rs.getDate("data_inicio"),
					rs.getDate("data_fim"),
					rs.getTime("hora_inicio"),
					rs.getTime("hora_fim"),
					rs.getString("rua"),
					rs.getString("numero_rua"),
					rs.getString("cep"),
					rs.getString("cidade"),
					rs.getString("bairro"),
					rs.getInt("capacidade_max"),
					rs.getInt("id_usuario_criador")
				);
			}
			st.close();
		} catch (Exception e) {
			System.err.println(e.getMessage());
		}
		return evento;
	}
	
	public List<Evento> get() {
		return get("");
	}

	public List<Evento> getOrderByID() {
		return get("id_evento");		
	}
	
	public List<Evento> getOrderByNome() {
		return get("nome");		
	}
	
	public List<Evento> getOrderByData() {
		return get("data_inicio");		
	}
	
	private List<Evento> get(String orderBy) {
		List<Evento> eventos = new ArrayList<Evento>();
		
		try {
			Statement st = conexao.createStatement(ResultSet.TYPE_SCROLL_INSENSITIVE, ResultSet.CONCUR_READ_ONLY);
			String sql = "SELECT * FROM evento" + ((orderBy.trim().length() == 0) ? "" : (" ORDER BY " + orderBy));
			ResultSet rs = st.executeQuery(sql);            
			while(rs.next()) {                 
				Evento e = new Evento(
					rs.getInt("id_evento"),
					rs.getString("nome"),
					rs.getString("descricao"),
					rs.getDate("data_inicio"),
					rs.getDate("data_fim"),
					rs.getTime("hora_inicio"),
					rs.getTime("hora_fim"),
					rs.getString("rua"),
					rs.getString("numero_rua"),
					rs.getString("cep"),
					rs.getString("cidade"),
					rs.getString("bairro"),
					rs.getInt("capacidade_max"),
					rs.getInt("id_usuario_criador")
				);
				eventos.add(e);
			}
			st.close();
		} catch (Exception e) {
			System.err.println(e.getMessage());
		}
		return eventos;
	}
	
	public boolean update(Evento evento) {
		boolean status = false;
		try {  
			String sql = "UPDATE evento SET nome=?, descricao=?, rua=?, numero_rua=?, cep=?, cidade=?, bairro=?, capacidade_max=?, id_usuario_criador=?, data_inicio=?, data_fim=?, hora_inicio=?, hora_fim=? WHERE id_evento=?";
			
			PreparedStatement st = conexao.prepareStatement(sql);
			st.setString(1, evento.getNome());
			st.setString(2, evento.getDescricao());
			st.setString(3, evento.getRua());
			st.setString(4, evento.getNumeroRua());
			st.setString(5, evento.getCep());
			st.setString(6, evento.getCidade());
			st.setString(7, evento.getBairro());
			st.setInt(8, evento.getCapacidadeMax());
			st.setInt(9, evento.getIdUsuarioCriador());
			st.setDate(10, evento.getDataInicio());
			st.setDate(11, evento.getDataFim());
			st.setTime(12, evento.getHoraInicio());
			st.setTime(13, evento.getHoraFim());
			st.setInt(14, evento.getIdEvento());
			
			st.executeUpdate();
			st.close();
			status = true;
		} catch (SQLException u) {  
			throw new RuntimeException(u);
		}
		return status;
	}
	
	public boolean delete(int id) {
		boolean status = false;
		try {  
			Statement st = conexao.createStatement();
			st.executeUpdate("DELETE FROM evento WHERE id_evento = " + id);
			st.close();
			status = true;
		} catch (SQLException u) {  
			throw new RuntimeException(u);
		}
		return status;
	}
}