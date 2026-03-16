import React, { useState } from "react";
import { useSagas } from "../hooks/useSagas";
import { useMovies } from "../hooks/useMovies";
import { useDiscounts } from "../hooks/useDiscounts";
import { moviesApi } from "../api/movies.api";
import { sagasApi } from "../api/sagas.api";
import { discountsApi } from "../api/discounts.api";
import { Movie, Saga, DiscountRule } from "../types";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";

type Tab = "movies" | "sagas" | "discounts";

export const BackOfficePage: React.FC = () => {
  const [tab, setTab] = useState<Tab>("movies");

  const tabStyle = (t: Tab): React.CSSProperties => ({
    padding: "8px 20px",
    border: "none",
    background: tab === t ? "#111" : "#f4f4f4",
    color: tab === t ? "#fff" : "#555",
    fontWeight: 700,
    fontSize: "13px",
    borderRadius: "6px",
    cursor: "pointer",
  });

  return (
    <div style={{ padding: "32px" }}>
      <h1 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "24px" }}>
        Back Office
      </h1>
      <div style={{ display: "flex", gap: "8px", marginBottom: "28px" }}>
        <button style={tabStyle("movies")} onClick={() => setTab("movies")}>
          Films
        </button>
        <button style={tabStyle("sagas")} onClick={() => setTab("sagas")}>
          Sagas
        </button>
        <button
          style={tabStyle("discounts")}
          onClick={() => setTab("discounts")}
        >
          Remises
        </button>
      </div>

      {tab === "movies" && <MoviesAdmin />}
      {tab === "sagas" && <SagasAdmin />}
      {tab === "discounts" && <DiscountsAdmin />}
    </div>
  );
};

const MoviesAdmin: React.FC = () => {
  const { movies, reload } = useMovies();
  const { sagas } = useSagas();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [sagaId, setSagaId] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const sagaOptions = sagas.map((s) => ({ value: s.id, label: s.name }));

  const handleCreate = async () => {
    if (!title || !price) return;
    await moviesApi.create({
      title,
      price: parseFloat(price),
      sagaId: sagaId ? Number(sagaId) : undefined,
    });
    setTitle("");
    setPrice("");
    setSagaId("");
    reload();
  };

  const handleUpdate = async (movie: Movie) => {
    await moviesApi.update(movie.id, {
      title: movie.title,
      price: movie.price,
      sagaId: movie.saga?.id ?? null,
    });
    setEditingId(null);
    reload();
  };

  const handleDelete = async (id: number) => {
    if (!!window.confirm("Supprimer ce film ?")) await moviesApi.remove(id);
    reload();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card>
        <h2 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px" }}>
          Ajouter un film
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 120px 1fr auto",
            gap: "12px",
            alignItems: "end",
          }}
        >
          <Input
            label="Titre"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Titre du film"
          />
          <Input
            label="Prix (€)"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="20"
          />
          <Select
            label="Saga (optionnel)"
            options={sagaOptions}
            value={sagaId}
            onChange={(e) => setSagaId(e.target.value)}
          />
          <Button onClick={handleCreate}>Ajouter</Button>
        </div>
      </Card>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {movies.map((movie) => (
          <MovieRow
            key={movie.id}
            movie={movie}
            sagas={sagas}
            isEditing={editingId === movie.id}
            onEdit={() => setEditingId(movie.id)}
            onSave={handleUpdate}
            onCancel={() => setEditingId(null)}
            onDelete={() => handleDelete(movie.id)}
          />
        ))}
      </div>
    </div>
  );
};

const MovieRow: React.FC<{
  movie: Movie;
  sagas: Saga[];
  isEditing: boolean;
  onEdit: () => void;
  onSave: (m: Movie) => void;
  onCancel: () => void;
  onDelete: () => void;
}> = ({ movie, sagas, isEditing, onEdit, onSave, onCancel, onDelete }) => {
  const [title, setTitle] = useState(movie.title);
  const [price, setPrice] = useState(String(movie.price));
  const [sagaId, setSagaId] = useState(String(movie.saga?.id ?? ""));

  const sagaOptions = sagas.map((s) => ({ value: s.id, label: s.name }));

  if (!isEditing) {
    return (
      <Card
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          padding: "12px 20px",
        }}
      >
        <div style={{ flex: 1 }}>
          <span style={{ fontWeight: 700, fontSize: "14px" }}>
            {movie.title}
          </span>
          {movie.saga && (
            <span
              style={{ color: "#aaa", fontSize: "12px", marginLeft: "8px" }}
            >
              [{movie.saga.name}]
            </span>
          )}
        </div>
        <span style={{ fontWeight: 700 }}>{movie.price} €</span>
        <Button variant="secondary" size="sm" onClick={onEdit}>
          Modifier
        </Button>
        <Button variant="danger" size="sm" onClick={onDelete}>
          Supprimer
        </Button>
      </Card>
    );
  }

  return (
    <Card style={{ padding: "12px 20px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 120px 1fr auto auto",
          gap: "12px",
          alignItems: "end",
        }}
      >
        <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        <Input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <Select
          options={sagaOptions}
          value={sagaId}
          onChange={(e) => setSagaId(e.target.value)}
        />
        <Button
          size="sm"
          onClick={() =>
            onSave({
              ...movie,
              title,
              price: parseFloat(price),
              saga: sagas.find((s) => s.id === Number(sagaId)) ?? null,
            })
          }
        >
          Sauvegarder
        </Button>
        <Button variant="secondary" size="sm" onClick={onCancel}>
          Annuler
        </Button>
      </div>
    </Card>
  );
};

const SagasAdmin: React.FC = () => {
  const { sagas, reload } = useSagas();
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  const handleCreate = async () => {
    if (!name) return;
    await sagasApi.create(name);
    setName("");
    reload();
  };

  const handleUpdate = async (id: number) => {
    await sagasApi.update(id, editName);
    setEditingId(null);
    reload();
  };

  const handleDelete = async (id: number) => {
    if (
      !!window.confirm(
        "Supprimer cette saga ? Les films associés seront dissociés.",
      )
    )
      await sagasApi.remove(id);
    reload();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card>
        <h2 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px" }}>
          Ajouter une saga
        </h2>
        <div style={{ display: "flex", gap: "12px", alignItems: "end" }}>
          <div style={{ flex: 1 }}>
            <Input
              label="Nom de la saga"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Star Wars"
            />
          </div>
          <Button onClick={handleCreate}>Ajouter</Button>
        </div>
      </Card>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {sagas.map((saga) => (
          <Card
            key={saga.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              padding: "12px 20px",
            }}
          >
            {editingId === saga.id ? (
              <>
                <Input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{ flex: 1 }}
                />
                <Button size="sm" onClick={() => handleUpdate(saga.id)}>
                  Sauvegarder
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setEditingId(null)}
                >
                  Annuler
                </Button>
              </>
            ) : (
              <>
                <span style={{ flex: 1, fontWeight: 700 }}>{saga.name}</span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setEditingId(saga.id);
                    setEditName(saga.name);
                  }}
                >
                  Modifier
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(saga.id)}
                >
                  Supprimer
                </Button>
              </>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

const DiscountsAdmin: React.FC = () => {
  const { rules, reload } = useDiscounts();
  const { sagas } = useSagas();
  const [sagaId, setSagaId] = useState("");
  const [minItems, setMinItems] = useState("");
  const [percent, setPercent] = useState("");

  const sagaOptions = sagas.map((s) => ({ value: s.id, label: s.name }));

  const handleCreate = async () => {
    if (!sagaId || !minItems || !percent) return;
    await discountsApi.create({
      sagaId: Number(sagaId),
      minDistinctItems: Number(minItems),
      discountPercent: Number(percent),
    });
    setSagaId("");
    setMinItems("");
    setPercent("");
    reload();
  };

  const handleDelete = async (id: number) => {
    if (!!window.confirm("Supprimer cette règle ?"))
      await discountsApi.remove(id);
    reload();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card>
        <h2 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px" }}>
          Ajouter une règle de remise
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 160px 160px auto",
            gap: "12px",
            alignItems: "end",
          }}
        >
          <Select
            label="Saga"
            options={sagaOptions}
            value={sagaId}
            onChange={(e) => setSagaId(e.target.value)}
          />
          <Input
            label="Min. films distincts"
            type="number"
            value={minItems}
            onChange={(e) => setMinItems(e.target.value)}
            placeholder="2"
          />
          <Input
            label="Remise (%)"
            type="number"
            value={percent}
            onChange={(e) => setPercent(e.target.value)}
            placeholder="10"
          />
          <Button onClick={handleCreate}>Ajouter</Button>
        </div>
        <p style={{ color: "#aaa", fontSize: "12px", marginTop: "10px" }}>
          Exemple : Min. 2 films distincts → 10% → si l'utilisateur achète ≥2
          DVDs différents de la saga, tous bénéficient de −10%.
        </p>
      </Card>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {rules.map((rule) => (
          <DiscountRuleRow
            key={rule.id}
            rule={rule}
            onDelete={() => handleDelete(rule.id)}
            onUpdate={reload}
          />
        ))}
      </div>
    </div>
  );
};

const DiscountRuleRow: React.FC<{
  rule: DiscountRule;
  onDelete: () => void;
  onUpdate: () => void;
}> = ({ rule, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [minItems, setMinItems] = useState(String(rule.minDistinctItems));
  const [percent, setPercent] = useState(String(rule.discountPercent));

  const handleSave = async () => {
    await discountsApi.update(rule.id, {
      minDistinctItems: Number(minItems),
      discountPercent: Number(percent),
    });
    setIsEditing(false);
    onUpdate();
  };

  if (!isEditing) {
    return (
      <Card
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          padding: "12px 20px",
        }}
      >
        <div style={{ flex: 1 }}>
          <span style={{ fontWeight: 700 }}>{rule.saga.name}</span>
          <span style={{ color: "#aaa", fontSize: "13px", marginLeft: "12px" }}>
            ≥ {rule.minDistinctItems} films distincts → −{rule.discountPercent}%
          </span>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsEditing(true)}
        >
          Modifier
        </Button>
        <Button variant="danger" size="sm" onClick={onDelete}>
          Supprimer
        </Button>
      </Card>
    );
  }

  return (
    <Card style={{ padding: "12px 20px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 160px 160px auto auto",
          gap: "12px",
          alignItems: "end",
        }}
      >
        <div style={{ fontWeight: 700 }}>{rule.saga.name}</div>
        <Input
          label="Min. distincts"
          type="number"
          value={minItems}
          onChange={(e) => setMinItems(e.target.value)}
        />
        <Input
          label="Remise (%)"
          type="number"
          value={percent}
          onChange={(e) => setPercent(e.target.value)}
        />
        <Button size="sm" onClick={handleSave}>
          Sauvegarder
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsEditing(false)}
        >
          Annuler
        </Button>
      </div>
    </Card>
  );
};
