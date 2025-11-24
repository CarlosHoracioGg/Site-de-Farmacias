/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Main.java to edit this template
 */
package conexao;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
/**
 *
 * @author Aluno 32
 */
public class Conexao {
    private static final String DB_URL = "jdbc:sqlite:Banco/DBFarmacia.db";
    
    public static Connection connect(){
        Connection conn = null;
        try {
            conn = DriverManager.getConnection(DB_URL);
            System.out.println("Conectado ao SQLitre com sucesso!");
        } catch(SQLException e){
            System.out.println("Erro na conexão: "+ e.getMessage());
        }
        return conn;
    
    }
    /**
     * @param args the command line arguments
     */
    public static void main(String[] args) {
        connect();
    }
    
}
