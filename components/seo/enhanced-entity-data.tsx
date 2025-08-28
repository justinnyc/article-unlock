interface EnhancedEntityDataProps {
  entities: Array<{
    name: string;
    type: string;
    description?: string;
    url?: string;
  }>;
}

export function EnhancedEntityData({ entities }: EnhancedEntityDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": entities.map((entity, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": entity.type,
        "name": entity.name,
        "description": entity.description,
        "url": entity.url
      }
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData)
      }}
    />
  );
}