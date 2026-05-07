package dao;

import model.Usuario;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.Date;
import java.util.ArrayList;
import java.util.List;

public class UsuarioDAO extends DAO {	
	public UsuarioDAO() {
		super();
		conectar();
	}
	
	@Override
	public void finalize() {
		close();
	}
	
	public boolean insert(Usuario usuario) {
		boolean status = false;
		try {
			String sql = "INSERT INTO usuario (nome, email, cpf, senha, endereco, quant_moedas, data_nasc) "
		               + "VALUES (?, ?, ?, ?, ?, ?, ?);";
			PreparedStatement st = conexao.prepareStatement(sql);
			st.setString(1, usuario.getNome());
			st.setString(2, usuario.getEmail());
			st.setString(3, usuario.getCpf());
			st.setString(4, usuario.getSenha());
			st.setString(5, usuario.getEndereco());
			st.setInt(6, usuario.getQuantMoedas());
			st.setDate(7, usuario.getDataNasc());
			st.executeUpdate();
			st.close();
			status = true;
		} catch (SQLException u) {  
			throw new RuntimeException(u);
		}
		return status;
	}

	public Usuario get(int id) {
		Usuario usuario = null;
		try {
			Statement st = conexao.createStatement(ResultSet.TYPE_SCROLL_INSENSITIVE, ResultSet.CONCUR_READ_ONLY);
			String sql = "SELECT * FROM usuario WHERE id_usuario=" + id;
			ResultSet rs = st.executeQuery(sql);    
			if(rs.next()){            
				usuario = new Usuario(
					rs.getInt("id_usuario"), rs.getString("nome"), rs.getString("email"), 
					rs.getString("cpf"), rs.getDate("data_nasc"), rs.getString("senha"),
					rs.getString("endereco"), rs.getInt("quant_moedas")
				);
			}
			st.close();
		} catch (Exception e) {
			System.err.println(e.getMessage());
		}
		return usuario;
	}
	
	public List<Usuario> get() {
		List<Usuario> usuarios = new ArrayList<Usuario>();
		try {
			Statement st = conexao.createStatement(ResultSet.TYPE_SCROLL_INSENSITIVE, ResultSet.CONCUR_READ_ONLY);
			String sql = "SELECT * FROM usuario ORDER BY id_usuario";
			ResultSet rs = st.executeQuery(sql);            
			while(rs.next()) {                  
				usuarios.add(new Usuario(
					rs.getInt("id_usuario"), rs.getString("nome"), rs.getString("email"), 
					rs.getString("cpf"), rs.getDate("data_nasc"), rs.getString("senha"),
					rs.getString("endereco"), rs.getInt("quant_moedas")
				));
			}
			st.close();
		} catch (Exception e) {
			System.err.println(e.getMessage());
		}
		return usuarios;
	}
	
	public boolean update(Usuario usuario) {
		boolean status = false;
		try {  
			String sql = "UPDATE usuario SET nome = ?, email = ?, cpf = ?, senha = ?, endereco = ?, quant_moedas = ?, data_nasc = ? WHERE id_usuario = ?";
			PreparedStatement st = conexao.prepareStatement(sql);
			st.setString(1, usuario.getNome());
			st.setString(2, usuario.getEmail());
			st.setString(3, usuario.getCpf());
			st.setString(4, usuario.getSenha());
			st.setString(5, usuario.getEndereco());
			st.setInt(6, usuario.getQuantMoedas());
			st.setDate(7, usuario.getDataNasc());
			st.setInt(8, usuario.getIdUsuario());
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
	        int linhasAfetadas = st.executeUpdate("DELETE FROM usuario WHERE id_usuario = " + id);
	        st.close();
	        
	        status = (linhasAfetadas > 0);
	    } catch (SQLException u) {  
	        throw new RuntimeException(u);
	    }
	    return status;
	}
	
	public Usuario autenticar(String email, String senha) {
	    Usuario usuario = null;
	    try {
	        String sql = "SELECT * FROM usuario WHERE email = ? AND senha = ?";
	        PreparedStatement st = conexao.prepareStatement(sql);
	        st.setString(1, email);
	        st.setString(2, senha);
	        ResultSet rs = st.executeQuery();
	        if (rs.next()) {
	            usuario = new Usuario(rs.getInt("id_usuario"), rs.getString("nome"), rs.getString("email"), 
	                                  rs.getString("cpf"), rs.getDate("data_nasc"), rs.getString("senha"), 
	                                  rs.getString("endereco"), rs.getInt("quant_moedas"));
	        }
	        st.close();
	    } catch (Exception e) {
	        System.err.println(e.getMessage());
	    }
	    return usuario;
	}
}