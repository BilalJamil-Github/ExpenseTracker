package com.project.expenseTrackerBackend.Security;
import io.jsonwebtoken.security.Keys;
import java.security.Key;
import java.util.Date;

import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.Jwts;
import org.springframework.stereotype.Component;


@Component
public class JWTUtil {
    private static final String SECRET = "Wm9WjZK9q8K1P7PNUoXc9oKQf5jKPlRkV4J1YZd8Yd8=";
    private final long EXPIRATION_MS = 24 * 60 * 60 * 1000;

    private final Key key = Keys.hmacShaKeyFor(SECRET.getBytes());

    public String generateToken(String username , String userid){
        return Jwts.builder()
                .setSubject(username)
                .claim("uid" , userid)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_MS))
                .signWith(key)
                .compact();

    }

    public String ValidateAndExtractUsername(String token){
        return Jwts.parserBuilder()
                .setSigningKey(key).build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }


    public String ValidateUserId(String token){
        return Jwts.parserBuilder()
                .setSigningKey(key).build()
                .parseClaimsJws(token)
                .getBody()
                .get("uid")
                .toString();

    }

}
