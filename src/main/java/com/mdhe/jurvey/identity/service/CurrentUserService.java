package com.mdhe.jurvey.identity.service;

import com.mdhe.jurvey.identity.repository.AppUserRepository;
import com.mdhe.jurvey.identity.schema.AppUser;
import com.nimbusds.oauth2.sdk.auth.JWTAuthentication;
import jakarta.transaction.Transactional;
import org.springframework.modulith.NamedInterface;
import org.springframework.security.authentication.AuthenticationCredentialsNotFoundException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Service;

import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
@NamedInterface
public class CurrentUserService {
    private final AppUserRepository appUserRepository;

    public CurrentUserService(AppUserRepository appUserRepository) {
        this.appUserRepository = appUserRepository;
    }

    @Transactional(Transactional.TxType.REQUIRES_NEW)
    public AppUser syncAndGetCurrentUser() {
        Jwt jwt = jwt();
        UUID id = UUID.fromString(jwt.getSubject());
        String preferredUsername = jwt.getClaimAsString("preferred_username");
        String name = jwt.getClaimAsString("name");
        String email = jwt.getClaimAsString("email");

        Optional<AppUser> userFromDb = appUserRepository.findById(id.toString());
        AppUser user;
        if (userFromDb.isEmpty()) {
            user = new AppUser(id.toString(), preferredUsername, name, email);
            appUserRepository.saveAndFlush(user);
        } else {
            user = userFromDb.get();
            if (!Objects.equals(user.getDisplayName(), name) || !Objects.equals(user.getEmail(), email) || !Objects.equals(user.getUsername(), preferredUsername)) {
                user.setUsername(preferredUsername);
                user.setDisplayName(name);
                user.setEmail(email);
                appUserRepository.saveAndFlush(user);
            }

        }
        return user;

    }

    private Jwt jwt() {
        if (authentication() instanceof JwtAuthenticationToken jwtAuth) {
            return jwtAuth.getToken();
        }
        throw new AuthenticationCredentialsNotFoundException("No authenticated user for this request");
    }

    private Authentication authentication() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null) {
            throw new AuthenticationCredentialsNotFoundException("No authenticated user for this request");
        }
        return auth;
    }
}
