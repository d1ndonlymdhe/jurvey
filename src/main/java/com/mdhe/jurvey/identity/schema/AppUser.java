package com.mdhe.jurvey.identity.schema;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import org.springframework.modulith.NamedInterface;

import java.time.LocalDateTime;

@Entity
@EntityListeners(AuditingEntityListener.class)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@NamedInterface
public class AppUser {
    @Id
    @Getter
    private String id;

    @Column(nullable = false)
    @Setter
    @Getter
    private String username;

    @Setter
    @Getter
    private String displayName;

    @Setter
    @Getter
    private String email;

    @Getter
    @CreatedDate
    private LocalDateTime createdAt;

    @Getter
    @LastModifiedDate
    private LocalDateTime updatedAt;

    public AppUser(String id,String username, String displayName, String email){
        this.id = id;
        this.username = username;
        this.displayName = displayName;
        this.email = email;
    }
}
