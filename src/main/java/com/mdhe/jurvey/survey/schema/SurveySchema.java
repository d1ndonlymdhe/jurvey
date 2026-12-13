package com.mdhe.jurvey.survey.schema;

import com.mdhe.jurvey.identity.schema.AppUser;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Entity
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class SurveySchema {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Getter
    private String id;

    @Getter
    @Setter
    @NotNull
    private String name;

    @Getter
    @Setter
    @NotNull
    private String title;

    @Getter
    @Setter
    @NotNull
    private String description;

    @OneToMany(
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            mappedBy = "survey",
            fetch = FetchType.LAZY
    )
    @OrderColumn(name = "position")
    @Getter
    private List<SurveyDataPoint> dataPointList = new ArrayList<>();

    @Getter
    @ManyToOne(
            fetch = FetchType.LAZY,
            optional = false
    )
    private AppUser owner;

    @CreatedDate
    @Getter
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Setter
    private LocalDateTime updatedAt;


    public SurveySchema(String name, String title, String description, AppUser user) {
        this.name = name;
        this.title = title;
        this.description = description;
        this.owner = user;
    }
}
