/* eslint-disable @next/next/no-img-element, react-hooks/set-state-in-effect */
"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type AuthMode = "login" | "register";
type GalleryKind = "Image" | "Video";

type AdminUser = {
  id: number;
  name: string;
  email: string;
  password: string;
};

type GalleryItem = {
  id: number;
  title: string;
  type: GalleryKind;
  url: string;
  category: string;
  status: "Published" | "Draft";
};

type Expert = {
  id: number;
  name: string;
  role: string;
  experience: string;
  languages: string;
  image: string;
  bio: string;
  status: "Active" | "Inactive";
};

const pageSize = 4;

const initialUsers: AdminUser[] = [
  { id: 1, name: "Healboxx Admin", email: "admin@healboxx.com", password: "admin123" },
];

const initialGallery: GalleryItem[] = [
  {
    id: 1,
    title: "Wellness workshop moment",
    type: "Image",
    url: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=900&q=80",
    category: "Corporate session",
    status: "Published",
  },
  {
    id: 2,
    title: "Therapy awareness reel",
    type: "Video",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    category: "Awareness",
    status: "Published",
  },
  {
    id: 3,
    title: "Campus counselling drive",
    type: "Image",
    url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80",
    category: "Campus",
    status: "Draft",
  },
  {
    id: 4,
    title: "Mindfulness program clip",
    type: "Video",
    url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    category: "Mindfulness",
    status: "Published",
  },
];

const initialExperts: Expert[] = [
  {
    id: 101,
    name: "Dr. Nancy Kurian",
    role: "Psychologist",
    experience: "15+ years",
    languages: "English, Tamil, Malayalam",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=700&q=80",
    bio: "Seasoned psychologist supporting emotional wellness, relationship counselling, and personal growth programs.",
    status: "Active",
  },
  {
    id: 102,
    name: "Dr. Venugopal V",
    role: "Yoga Consultant and Diet Counsellor",
    experience: "12+ years",
    languages: "English, Tamil, Hindi",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80",
    bio: "Wellness coach focused on naturopathy, diabetes reversal, nutrition, and lifestyle transformation.",
    status: "Active",
  },
  {
    id: 103,
    name: "Ms. Vijaya Lakshmi",
    role: "Counselling Psychologist",
    experience: "8+ years",
    languages: "English, Tamil",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80",
    bio: "Helps clients with stress, confidence, family wellbeing, and supportive therapy plans.",
    status: "Active",
  },
  {
    id: 104,
    name: "Mr. Sai Ravindra Y",
    role: "Leadership and Stress Management Trainer",
    experience: "10+ years",
    languages: "English, Telugu, Hindi",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
    bio: "Corporate trainer for motivation, communication, campus-to-corporate, and leadership development.",
    status: "Inactive",
  },
];

const emptyGallery: Omit<GalleryItem, "id"> = {
  title: "",
  type: "Image",
  url: "",
  category: "",
  status: "Published",
};

const emptyExpert: Omit<Expert, "id"> = {
  name: "",
  role: "",
  experience: "",
  languages: "",
  image: "",
  bio: "",
  status: "Active",
};

const emptyAuthForm = {
  name: "",
  email: "",
  password: "",
};

function paginate<T>(items: T[], page: number) {
  const maxPage = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(page, maxPage);
  const start = (safePage - 1) * pageSize;

  return {
    page: safePage,
    maxPage,
    rows: items.slice(start, start + pageSize),
  };
}

export default function Home() {
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [authForm, setAuthForm] = useState(emptyAuthForm);
  const [authMessage, setAuthMessage] = useState("");
  const [adminUsers, setAdminUsers] = useState(initialUsers);
  const [loggedInUser, setLoggedInUser] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState<"gallery" | "experts">("gallery");
  const [gallery, setGallery] = useState(initialGallery);
  const [experts, setExperts] = useState(initialExperts);
  const [galleryForm, setGalleryForm] = useState(emptyGallery);
  const [expertForm, setExpertForm] = useState(emptyExpert);
  const [editingGalleryId, setEditingGalleryId] = useState<number | null>(null);
  const [editingExpertId, setEditingExpertId] = useState<number | null>(null);
  const [galleryPage, setGalleryPage] = useState(1);
  const [expertPage, setExpertPage] = useState(1);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const savedGallery = window.localStorage.getItem("healboxx-gallery");
    const savedExperts = window.localStorage.getItem("healboxx-experts");
    const savedUsers = window.localStorage.getItem("healboxx-admin-users");
    const savedSession = window.localStorage.getItem("healboxx-admin-session");

    if (savedGallery) setGallery(JSON.parse(savedGallery) as GalleryItem[]);
    if (savedExperts) setExperts(JSON.parse(savedExperts) as Expert[]);
    if (savedUsers) setAdminUsers(JSON.parse(savedUsers) as AdminUser[]);
    if (savedSession) setLoggedInUser(JSON.parse(savedSession) as AdminUser);

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) window.localStorage.setItem("healboxx-gallery", JSON.stringify(gallery));
  }, [gallery, isHydrated]);

  useEffect(() => {
    if (isHydrated) window.localStorage.setItem("healboxx-experts", JSON.stringify(experts));
  }, [experts, isHydrated]);

  useEffect(() => {
    if (isHydrated) window.localStorage.setItem("healboxx-admin-users", JSON.stringify(adminUsers));
  }, [adminUsers, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    if (loggedInUser) {
      window.localStorage.setItem("healboxx-admin-session", JSON.stringify(loggedInUser));
    } else {
      window.localStorage.removeItem("healboxx-admin-session");
    }
  }, [loggedInUser, isHydrated]);

  const galleryView = useMemo(() => paginate(gallery, galleryPage), [gallery, galleryPage]);
  const expertView = useMemo(() => paginate(experts, expertPage), [experts, expertPage]);

  function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password.trim();
    const name = authForm.name.trim();

    if (!email || !password || (authMode === "register" && !name)) {
      setAuthMessage("Please fill all required fields.");
      return;
    }

    if (authMode === "login") {
      const user = adminUsers.find((item) => item.email.toLowerCase() === email && item.password === password);
      if (!user) {
        setAuthMessage("Invalid email or password.");
        return;
      }

      setLoggedInUser(user);
      setAuthForm(emptyAuthForm);
      setAuthMessage("");
      return;
    }

    const alreadyExists = adminUsers.some((item) => item.email.toLowerCase() === email);
    if (alreadyExists) {
      setAuthMessage("This email already has an admin account.");
      return;
    }

    const newUser = { id: Date.now(), name, email, password };
    setAdminUsers((users) => [newUser, ...users]);
    setLoggedInUser(newUser);
    setAuthForm(emptyAuthForm);
    setAuthMessage("");
  }

  function logout() {
    setLoggedInUser(null);
    setAuthMode("login");
    setAuthForm(emptyAuthForm);
    setAuthMessage("");
  }

  function saveGallery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = { ...galleryForm, title: galleryForm.title.trim(), url: galleryForm.url.trim() };

    if (!payload.title || !payload.url || !payload.category.trim()) return;

    if (editingGalleryId) {
      setGallery((items) => items.map((item) => (item.id === editingGalleryId ? { ...item, ...payload } : item)));
      setEditingGalleryId(null);
    } else {
      setGallery((items) => [{ id: Date.now(), ...payload, category: payload.category.trim() }, ...items]);
      setGalleryPage(1);
    }

    setGalleryForm(emptyGallery);
  }

  function saveExpert(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = {
      ...expertForm,
      name: expertForm.name.trim(),
      role: expertForm.role.trim(),
      image: expertForm.image.trim(),
    };

    if (!payload.name || !payload.role || !payload.image || !payload.bio.trim()) return;

    if (editingExpertId) {
      setExperts((items) => items.map((item) => (item.id === editingExpertId ? { ...item, ...payload } : item)));
      setEditingExpertId(null);
    } else {
      setExperts((items) => [{ id: Date.now(), ...payload }, ...items]);
      setExpertPage(1);
    }

    setExpertForm(emptyExpert);
  }

  if (!loggedInUser) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f8f4] px-5 py-10 text-[#13251e]">
        <section className="w-full max-w-md rounded-lg border border-[#d7e2d8] bg-white p-6 shadow-sm">
          <div className="mb-7 flex flex-col items-center text-center">
            <img
              className="mb-3 h-16 w-16 object-contain"
              src="https://healboxx.com/assets1/img/logo-icon.png"
              alt="HealBoxx logo"
            />
            <h1 className="text-3xl font-bold tracking-normal">HealBoxx</h1>
          </div>

          <div className="mb-6 flex rounded-lg border border-[#bed4c5] bg-[#eef6ef] p-1 text-sm font-semibold">
            <button
              className={`flex-1 rounded-md px-4 py-2 ${authMode === "login" ? "bg-[#1f6f5b] text-white" : "text-[#24483d]"}`}
              onClick={() => { setAuthMode("login"); setAuthMessage(""); }}
            >
              Login
            </button>
            <button
              className={`flex-1 rounded-md px-4 py-2 ${authMode === "register" ? "bg-[#1f6f5b] text-white" : "text-[#24483d]"}`}
              onClick={() => { setAuthMode("register"); setAuthMessage(""); }}
            >
              Register
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleAuth}>
            {authMode === "register" && (
              <Field label="Name" value={authForm.name} onChange={(value) => setAuthForm({ ...authForm, name: value })} />
            )}
            <Field label="Email" value={authForm.email} onChange={(value) => setAuthForm({ ...authForm, email: value })} />
            <Field label="Password" type="password" value={authForm.password} onChange={(value) => setAuthForm({ ...authForm, password: value })} />
            {authMessage && <p className="rounded-lg bg-[#fff2ef] px-3 py-2 text-sm font-semibold text-[#a33328]">{authMessage}</p>}
            <button className="h-11 w-full rounded-lg bg-[#1f6f5b] px-5 text-sm font-bold text-white" type="submit">
              {authMode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f8f4] text-[#13251e]">
      <section className="border-b border-[#dce6d2] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-8 lg:px-8">
          <nav className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase text-[#2d7d63]">Healboxx admin</p>
              <h1 className="text-3xl font-bold tracking-normal sm:text-4xl">Gallery and Experts Manager</h1>
              <p className="mt-2 text-sm font-semibold text-[#5c6b64]">Logged in as {loggedInUser.name}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex rounded-lg border border-[#bed4c5] bg-[#eef6ef] p-1 text-sm font-semibold">
                <button
                  className={`rounded-md px-4 py-2 ${activeTab === "gallery" ? "bg-[#1f6f5b] text-white" : "text-[#24483d]"}`}
                  onClick={() => setActiveTab("gallery")}
                >
                  Gallery
                </button>
                <button
                  className={`rounded-md px-4 py-2 ${activeTab === "experts" ? "bg-[#1f6f5b] text-white" : "text-[#24483d]"}`}
                  onClick={() => setActiveTab("experts")}
                >
                  Experts
                </button>
              </div>
              <button className="rounded-lg border border-[#b9cbbb] px-4 py-2 text-sm font-bold text-[#24483d]" onClick={logout}>
                Logout
              </button>
            </div>
          </nav>

          <div className="grid gap-4 sm:grid-cols-3">
            <Stat label="Gallery items" value={gallery.length.toString()} />
            <Stat label="Videos" value={gallery.filter((item) => item.type === "Video").length.toString()} />
            <Stat label="Active experts" value={experts.filter((expert) => expert.status === "Active").length.toString()} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[380px_1fr] lg:px-8">
        {activeTab === "gallery" ? (
          <>
            <Panel title={editingGalleryId ? "Edit gallery item" : "Add gallery item"}>
              <form className="space-y-4" onSubmit={saveGallery}>
                <Field label="Title" value={galleryForm.title} onChange={(value) => setGalleryForm({ ...galleryForm, title: value })} />
                <div className="grid grid-cols-2 gap-3">
                  <Select label="Type" value={galleryForm.type} options={["Image", "Video"]} onChange={(value) => setGalleryForm({ ...galleryForm, type: value as GalleryKind })} />
                  <Select label="Status" value={galleryForm.status} options={["Published", "Draft"]} onChange={(value) => setGalleryForm({ ...galleryForm, status: value as GalleryItem["status"] })} />
                </div>
                <Field label="Category" value={galleryForm.category} onChange={(value) => setGalleryForm({ ...galleryForm, category: value })} />
                <Field label="Media URL" value={galleryForm.url} onChange={(value) => setGalleryForm({ ...galleryForm, url: value })} />
                <FormActions onCancel={() => { setGalleryForm(emptyGallery); setEditingGalleryId(null); }} editing={Boolean(editingGalleryId)} />
              </form>
            </Panel>

            <Panel title="Gallery list">
              <div className="grid gap-4 md:grid-cols-2">
                {galleryView.rows.map((item) => (
                  <article key={item.id} className="overflow-hidden rounded-lg border border-[#d7e2d8] bg-white">
                    <div className="aspect-video bg-[#dde8e0]">
                      {item.type === "Image" ? (
                        <img className="h-full w-full object-cover" src={item.url} alt={item.title} />
                      ) : (
                        <video className="h-full w-full object-cover" src={item.url} controls muted />
                      )}
                    </div>
                    <div className="space-y-3 p-4">
                      <div>
                        <p className="text-xs font-bold uppercase text-[#2d7d63]">{item.type} / {item.status}</p>
                        <h2 className="text-lg font-bold">{item.title}</h2>
                        <p className="text-sm text-[#5c6b64]">{item.category}</p>
                      </div>
                      <RowActions
                        onEdit={() => { setGalleryForm(item); setEditingGalleryId(item.id); }}
                        onDelete={() => setGallery((items) => items.filter((row) => row.id !== item.id))}
                      />
                    </div>
                  </article>
                ))}
              </div>
              <Pagination page={galleryView.page} maxPage={galleryView.maxPage} onPage={setGalleryPage} />
            </Panel>
          </>
        ) : (
          <>
            <Panel title={editingExpertId ? "Edit expert details" : "Add expert details"}>
              <form className="space-y-4" onSubmit={saveExpert}>
                <Field label="Name" value={expertForm.name} onChange={(value) => setExpertForm({ ...expertForm, name: value })} />
                <Field label="Role / speciality" value={expertForm.role} onChange={(value) => setExpertForm({ ...expertForm, role: value })} />
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Experience" value={expertForm.experience} onChange={(value) => setExpertForm({ ...expertForm, experience: value })} />
                  <Select label="Status" value={expertForm.status} options={["Active", "Inactive"]} onChange={(value) => setExpertForm({ ...expertForm, status: value as Expert["status"] })} />
                </div>
                <Field label="Languages" value={expertForm.languages} onChange={(value) => setExpertForm({ ...expertForm, languages: value })} />
                <Field label="Photo URL" value={expertForm.image} onChange={(value) => setExpertForm({ ...expertForm, image: value })} />
                <label className="block text-sm font-semibold text-[#29473d]">
                  Bio
                  <textarea
                    className="mt-2 min-h-24 w-full rounded-lg border border-[#cbdace] bg-white px-3 py-2 text-sm outline-none ring-[#1f6f5b] focus:ring-2"
                    value={expertForm.bio}
                    onChange={(event) => setExpertForm({ ...expertForm, bio: event.target.value })}
                  />
                </label>
                <FormActions onCancel={() => { setExpertForm(emptyExpert); setEditingExpertId(null); }} editing={Boolean(editingExpertId)} />
              </form>
            </Panel>

            <Panel title="Experts list">
              <div className="space-y-4">
                {expertView.rows.map((expert) => (
                  <article key={expert.id} className="grid gap-4 rounded-lg border border-[#d7e2d8] bg-white p-4 sm:grid-cols-[104px_1fr_auto]">
                    <img className="h-26 w-26 rounded-lg object-cover" src={expert.image} alt={expert.name} />
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase text-[#2d7d63]">{expert.status} / {expert.experience}</p>
                      <h2 className="text-xl font-bold">{expert.name}</h2>
                      <p className="font-semibold text-[#456158]">{expert.role}</p>
                      <p className="mt-2 text-sm text-[#5c6b64]">{expert.bio}</p>
                      <p className="mt-2 text-xs font-semibold text-[#6a746f]">Languages: {expert.languages}</p>
                    </div>
                    <RowActions
                      onEdit={() => { setExpertForm(expert); setEditingExpertId(expert.id); }}
                      onDelete={() => setExperts((items) => items.filter((row) => row.id !== expert.id))}
                    />
                  </article>
                ))}
              </div>
              <Pagination page={expertView.page} maxPage={expertView.maxPage} onPage={setExpertPage} />
            </Panel>
          </>
        )}
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[#d7e2d8] bg-[#fbfdf9] p-4">
      <p className="text-sm font-semibold text-[#587067]">{label}</p>
      <p className="mt-2 text-3xl font-bold text-[#17382f]">{value}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-[#d7e2d8] bg-[#fbfdf9] p-5 shadow-sm">
      <h2 className="mb-5 text-xl font-bold">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, type = "text", value, onChange }: { label: string; type?: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-semibold text-[#29473d]">
      {label}
      <input
        className="mt-2 h-11 w-full rounded-lg border border-[#cbdace] bg-white px-3 text-sm outline-none ring-[#1f6f5b] focus:ring-2"
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-semibold text-[#29473d]">
      {label}
      <select
        className="mt-2 h-11 w-full rounded-lg border border-[#cbdace] bg-white px-3 text-sm outline-none ring-[#1f6f5b] focus:ring-2"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function FormActions({ editing, onCancel }: { editing: boolean; onCancel: () => void }) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <button className="h-11 rounded-lg bg-[#1f6f5b] px-5 text-sm font-bold text-white" type="submit">
        {editing ? "Update" : "Create"}
      </button>
      <button className="h-11 rounded-lg border border-[#b9cbbb] px-5 text-sm font-bold text-[#24483d]" type="button" onClick={onCancel}>
        Clear
      </button>
    </div>
  );
}

function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex h-fit gap-2">
      <button className="h-9 rounded-lg border border-[#b9cbbb] px-3 text-sm font-bold text-[#24483d]" onClick={onEdit}>Edit</button>
      <button className="h-9 rounded-lg bg-[#b94134] px-3 text-sm font-bold text-white" onClick={onDelete}>Delete</button>
    </div>
  );
}

function Pagination({ page, maxPage, onPage }: { page: number; maxPage: number; onPage: (page: number) => void }) {
  return (
    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#d7e2d8] pt-4 text-sm font-semibold text-[#456158]">
      <span>Page {page} of {maxPage}</span>
      <div className="flex gap-2">
        <button className="h-9 rounded-lg border border-[#b9cbbb] px-3 disabled:opacity-40" disabled={page === 1} onClick={() => onPage(page - 1)}>Prev</button>
        <button className="h-9 rounded-lg border border-[#b9cbbb] px-3 disabled:opacity-40" disabled={page === maxPage} onClick={() => onPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}



