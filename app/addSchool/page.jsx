"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2),
  address: z.string().min(5),
  city: z.string().min(2),
  state: z.string().min(2),
  contact: z.string().min(7),
  email_id: z.string().email(),
  image: z.any(),
});

export default function AddSchoolPage(){
  const [status, setStatus] = useState(null);
  const { register, handleSubmit, reset, formState:{ errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data) => {
    setStatus(null);
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("address", data.address);
    formData.append("city", data.city);
    formData.append("state", data.state);
    formData.append("contact", data.contact);
    formData.append("email_id", data.email_id);
    if (data.image && data.image.length > 0) formData.append("image", data.image[0]);

    try {
      const res = await fetch("/api/schools", { method: "POST", body: formData });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Upload failed');
      setStatus({ type: 'success', msg: 'School added successfully' });
      reset();
    } catch (e) {
      setStatus({ type: 'error', msg: e.message });
    }
  };

  return (
    <div>
      <h2 className="page-title">Add School</h2>
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>School Name</label>
          <input type="text" {...register('name')} />
          {errors.name && <div className="error">{errors.name.message}</div>}
        </div>

        <div style={{marginTop:12}}>
          <label>Address</label>
          <textarea {...register('address')}></textarea>
          {errors.address && <div className="error">{errors.address.message}</div>}
        </div>

        <div className="row" style={{marginTop:12}}>
          <div className="col">
            <label>City</label>
            <input type="text" {...register('city')} />
            {errors.city && <div className="error">{errors.city.message}</div>}
          </div>
          <div className="col">
            <label>State</label>
            <input type="text" {...register('state')} />
            {errors.state && <div className="error">{errors.state.message}</div>}
          </div>
        </div>

        <div className="row" style={{marginTop:12}}>
          <div className="col">
            <label>Contact</label>
            <input type="tel" {...register('contact')} />
            {errors.contact && <div className="error">{errors.contact.message}</div>}
          </div>
          <div className="col">
            <label>Email</label>
            <input type="email" {...register('email_id')} />
            {errors.email_id && <div className="error">{errors.email_id.message}</div>}
          </div>
        </div>

        <div style={{marginTop:12}}>
          <label>School Image</label>
          <input type="file" accept="image/*" {...register('image')} />
        </div>

        <div className="actions" style={{marginTop:14}}>
          <button className="btn" disabled={isSubmitting} type="submit">{isSubmitting ? 'Saving...' : 'Save School'}</button>
        </div>

        {status && (
          <div className={status.type === 'success' ? 'success' : 'error'} style={{marginTop:10}}>
            {status.msg}
          </div>
        )}
      </form>
    </div>
  )
}
