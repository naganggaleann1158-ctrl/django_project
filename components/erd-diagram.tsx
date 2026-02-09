"use client";

export function ERDDiagram() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">
          Entity Relationship Diagram
        </h2>
        <p className="text-sm text-muted-foreground">
          Database schema showing the relationships between models
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-card p-6">
        <svg
          viewBox="0 0 900 420"
          className="mx-auto w-full max-w-4xl"
          role="img"
          aria-label="Entity Relationship Diagram showing Author, Book, Member, and Borrowing tables and their relationships"
        >
          {/* Author Entity */}
          <g transform="translate(30, 30)">
            <rect
              width="190"
              height="140"
              rx="8"
              fill="hsl(215, 70%, 45%)"
              opacity="0.08"
              stroke="hsl(215, 70%, 45%)"
              strokeWidth="2"
            />
            <rect
              width="190"
              height="36"
              rx="8"
              fill="hsl(215, 70%, 45%)"
            />
            <rect
              width="190"
              height="18"
              y="18"
              fill="hsl(215, 70%, 45%)"
            />
            <text
              x="95"
              y="24"
              textAnchor="middle"
              fill="white"
              fontWeight="bold"
              fontSize="14"
            >
              Author
            </text>
            <text x="14" y="58" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              id (PK, AutoField)
            </text>
            <text x="14" y="78" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              name (CharField)
            </text>
            <text x="14" y="98" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              bio (TextField)
            </text>
            <text x="14" y="118" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              created_at (DateTime)
            </text>
          </g>

          {/* Book Entity */}
          <g transform="translate(355, 30)">
            <rect
              width="190"
              height="170"
              rx="8"
              fill="hsl(170, 55%, 42%)"
              opacity="0.08"
              stroke="hsl(170, 55%, 42%)"
              strokeWidth="2"
            />
            <rect
              width="190"
              height="36"
              rx="8"
              fill="hsl(170, 55%, 42%)"
            />
            <rect
              width="190"
              height="18"
              y="18"
              fill="hsl(170, 55%, 42%)"
            />
            <text
              x="95"
              y="24"
              textAnchor="middle"
              fill="white"
              fontWeight="bold"
              fontSize="14"
            >
              Book
            </text>
            <text x="14" y="58" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              id (PK, AutoField)
            </text>
            <text x="14" y="78" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              title (CharField)
            </text>
            <text x="14" y="98" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              isbn (CharField)
            </text>
            <text x="14" y="118" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              author_id (FK)
            </text>
            <text x="14" y="138" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              available (Boolean)
            </text>
            <text x="14" y="158" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              created_at (DateTime)
            </text>
          </g>

          {/* Member Entity */}
          <g transform="translate(30, 250)">
            <rect
              width="190"
              height="170"
              rx="8"
              fill="hsl(215, 70%, 45%)"
              opacity="0.08"
              stroke="hsl(215, 70%, 45%)"
              strokeWidth="2"
            />
            <rect
              width="190"
              height="36"
              rx="8"
              fill="hsl(215, 70%, 45%)"
            />
            <rect
              width="190"
              height="18"
              y="18"
              fill="hsl(215, 70%, 45%)"
            />
            <text
              x="95"
              y="24"
              textAnchor="middle"
              fill="white"
              fontWeight="bold"
              fontSize="14"
            >
              Member
            </text>
            <text x="14" y="58" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              id (PK, AutoField)
            </text>
            <text x="14" y="78" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              name (CharField)
            </text>
            <text x="14" y="98" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              email (EmailField)
            </text>
            <text x="14" y="118" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              phone (CharField)
            </text>
            <text x="14" y="138" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              membership_date (Date)
            </text>
            <text x="14" y="158" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              created_at (DateTime)
            </text>
          </g>

          {/* Borrowing Entity */}
          <g transform="translate(355, 250)">
            <rect
              width="190"
              height="170"
              rx="8"
              fill="hsl(40, 80%, 50%)"
              opacity="0.08"
              stroke="hsl(40, 80%, 50%)"
              strokeWidth="2"
            />
            <rect
              width="190"
              height="36"
              rx="8"
              fill="hsl(40, 80%, 50%)"
            />
            <rect
              width="190"
              height="18"
              y="18"
              fill="hsl(40, 80%, 50%)"
            />
            <text
              x="95"
              y="24"
              textAnchor="middle"
              fill="white"
              fontWeight="bold"
              fontSize="14"
            >
              Borrowing
            </text>
            <text x="14" y="58" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              id (PK, AutoField)
            </text>
            <text x="14" y="78" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              book_id (FK)
            </text>
            <text x="14" y="98" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              member_id (FK)
            </text>
            <text x="14" y="118" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              borrow_date (DateField)
            </text>
            <text x="14" y="138" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              return_date (DateField?)
            </text>
            <text x="14" y="158" fill="hsl(220, 20%, 25%)" fontSize="12" fontFamily="monospace">
              created_at (DateTime)
            </text>
          </g>

          {/* Relationship Labels Legend */}
          <g transform="translate(620, 30)">
            <rect
              width="250"
              height="150"
              rx="8"
              fill="hsl(210, 15%, 95%)"
              stroke="hsl(214, 20%, 88%)"
              strokeWidth="1"
            />
            <text x="20" y="28" fill="hsl(220, 20%, 10%)" fontWeight="bold" fontSize="13">
              Relationships
            </text>
            <line x1="20" y1="38" x2="230" y2="38" stroke="hsl(214, 20%, 85%)" strokeWidth="1" />
            <text x="20" y="60" fill="hsl(220, 20%, 25%)" fontSize="11">
              Author 1 --- * Book
            </text>
            <text x="20" y="78" fill="hsl(220, 10%, 45%)" fontSize="10">
              Each book has one author
            </text>
            <text x="20" y="100" fill="hsl(220, 20%, 25%)" fontSize="11">
              Book 1 --- * Borrowing
            </text>
            <text x="20" y="118" fill="hsl(220, 10%, 45%)" fontSize="10">
              A book can be borrowed many times
            </text>
            <text x="20" y="140" fill="hsl(220, 20%, 25%)" fontSize="11">
              Member 1 --- * Borrowing
            </text>
          </g>

          {/* Author -> Book relationship line */}
          <line
            x1="220"
            y1="100"
            x2="355"
            y2="100"
            stroke="hsl(215, 70%, 45%)"
            strokeWidth="2"
            markerEnd="url(#arrowhead)"
          />
          <text x="268" y="92" fill="hsl(215, 70%, 45%)" fontSize="11" fontWeight="600">
            1 : N
          </text>

          {/* Book -> Borrowing relationship line */}
          <line
            x1="450"
            y1="200"
            x2="450"
            y2="250"
            stroke="hsl(170, 55%, 42%)"
            strokeWidth="2"
            markerEnd="url(#arrowhead-green)"
          />
          <text x="458" y="230" fill="hsl(170, 55%, 42%)" fontSize="11" fontWeight="600">
            1 : N
          </text>

          {/* Member -> Borrowing relationship line */}
          <line
            x1="220"
            y1="335"
            x2="355"
            y2="335"
            stroke="hsl(40, 80%, 50%)"
            strokeWidth="2"
            markerEnd="url(#arrowhead-amber)"
          />
          <text x="268" y="328" fill="hsl(40, 80%, 50%)" fontSize="11" fontWeight="600">
            1 : N
          </text>

          {/* Arrow markers */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="10"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="hsl(215, 70%, 45%)"
              />
            </marker>
            <marker
              id="arrowhead-green"
              markerWidth="10"
              markerHeight="7"
              refX="10"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="hsl(170, 55%, 42%)"
              />
            </marker>
            <marker
              id="arrowhead-amber"
              markerWidth="10"
              markerHeight="7"
              refX="10"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="hsl(40, 80%, 50%)"
              />
            </marker>
          </defs>
        </svg>
      </div>
    </div>
  );
}
