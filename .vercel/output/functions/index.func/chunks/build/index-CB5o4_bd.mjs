import { _ as _sfc_main$1 } from './Badge-B997-dvM.mjs';
import { a8 as useSupabaseUser, a6 as useSeoMeta, i as _sfc_main$8, d as _sfc_main$d } from './server.mjs';
import { computed, mergeProps, withCtx, createTextVNode, unref, toDisplayString, ref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { z as publicAssetsURL } from '../_/nitro.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import 'vue-router';
import '@supabase/ssr';
import '@iconify/vue';
import 'tailwindcss/colors';
import '@vue/shared';
import '@vueuse/core';
import '@vueuse/shared';
import 'tailwind-variants';
import '@iconify/utils/lib/css/icon';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import '@iconify/utils';
import 'node:crypto';
import 'consola';
import 'node:fs';
import 'node:path';

const _imports_0 = publicAssetsURL("/laptop-baru.png");
const _imports_1 = publicAssetsURL("/mobile-baru.jpeg");
const _imports_2 = publicAssetsURL("/mobile-chart-baru.jpeg");
const _imports_3 = publicAssetsURL("/mobile-filter-baru.jpeg");
const _imports_4 = publicAssetsURL("/mobile-list-baru.jpeg");
function useScrollReveal(options = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }) {
  const target = ref(null);
  const isVisible = ref(false);
  return {
    target,
    isVisible
  };
}
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const user = useSupabaseUser();
    const { isVisible: laptopMockupVisible } = useScrollReveal();
    const { isVisible: mobileMockupVisible } = useScrollReveal();
    useSeoMeta({
      title: "FTracker - Catat Kas, Bagikan Laporan ke Anggota",
      description: "FTracker untuk bendahara dan keuangan pribadi: catat pemasukan dan pengeluaran, lihat ringkasan per periode, unduh rekap Excel/PDF per anggota."
    });
    const ctaDestination = computed(() => {
      return user.value ? "/dashboard" : "/login";
    });
    const ctaLabel = computed(() => {
      return user.value ? "Buka Dasbor Saya" : "Mulai Mencatat - Gratis";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UBadge = _sfc_main$1;
      const _component_UButton = _sfc_main$8;
      const _component_UIcon = _sfc_main$d;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col items-center justify-center min-h-[80vh] text-center px-4 pt-6 sm:pt-10" }, _attrs))} data-v-91ceac94>`);
      _push(ssrRenderComponent(_component_UBadge, {
        color: "primary",
        variant: "subtle",
        class: "mb-6 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide shadow-sm animate-fade-in-up"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Kas komunitas &amp; keuangan pribadi `);
          } else {
            return [
              createTextVNode(" Kas komunitas & keuangan pribadi ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<h1 class="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 text-gray-900 dark:text-white animate-fade-in-up animate-delay-100" data-v-91ceac94> Catat kas, <br class="hidden md:block" data-v-91ceac94><span class="text-primary" data-v-91ceac94>bagikan laporan ke anggota.</span></h1><p class="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-10 leading-relaxed font-normal animate-fade-in-up animate-delay-200" data-v-91ceac94> Untuk bendahara organisasi maupun keuangan pribadi: catat pemasukan dan pengeluaran, lihat ringkasan per periode, unduh rekap Excel/PDF per anggota. </p><div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 animate-fade-in-up animate-delay-300" data-v-91ceac94>`);
      _push(ssrRenderComponent(_component_UButton, {
        to: unref(ctaDestination),
        size: "xl",
        color: "primary",
        class: "px-8 py-3.5 rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer",
        "trailing-icon": unref(user) ? "i-heroicons-arrow-right-20-solid" : "i-heroicons-sparkles"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(ctaLabel))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(ctaLabel)), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (!unref(user)) {
        _push(ssrRenderComponent(_component_UButton, {
          to: "/login",
          size: "xl",
          color: "neutral",
          variant: "outline",
          class: "px-8 py-3.5 rounded-full font-bold cursor-pointer",
          icon: "i-heroicons-key"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Coba Magic Link `);
            } else {
              return [
                createTextVNode(" Coba Magic Link ")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-16 text-xs sm:text-sm text-gray-500 dark:text-gray-400 animate-fade-in-up animate-delay-300" data-v-91ceac94><span class="inline-flex items-center gap-1.5" data-v-91ceac94>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "i-heroicons-check-circle",
        class: "w-4 h-4 text-green-500"
      }, null, _parent));
      _push(` Gratis </span><span class="inline-flex items-center gap-1.5" data-v-91ceac94>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "i-heroicons-shield-check",
        class: "w-4 h-4 text-green-500"
      }, null, _parent));
      _push(` Data tersimpan di akun Supabase Anda </span><span class="inline-flex items-center gap-1.5" data-v-91ceac94>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "i-heroicons-device-phone-mobile",
        class: "w-4 h-4 text-green-500"
      }, null, _parent));
      _push(` Bisa dipakai di HP Android </span></div><div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-5xl w-full mb-16" data-v-91ceac94><div class="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm hover:border-primary/50 transition duration-300 animate-fade-in-up animate-delay-400" data-v-91ceac94><div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary" data-v-91ceac94>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "i-heroicons-chart-bar-square",
        class: "w-6 h-6"
      }, null, _parent));
      _push(`</div><h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2" data-v-91ceac94> Ringkasan per periode </h3><p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed" data-v-91ceac94> Lihat pemasukan, pengeluaran, dan sisa saldo per hari, bulan, atau tahun, lengkap dengan distribusi kategori. </p></div><div class="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm hover:border-primary/50 transition duration-300 animate-fade-in-up animate-delay-500" data-v-91ceac94><div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary" data-v-91ceac94>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "i-heroicons-user-group",
        class: "w-6 h-6"
      }, null, _parent));
      _push(`</div><h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2" data-v-91ceac94> Rekap kas per anggota </h3><p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed" data-v-91ceac94> Susun rekap matriks pembayaran kas per nama anggota dan unduh sebagai Excel atau PDF untuk dibagikan. </p></div><div class="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm hover:border-primary/50 transition duration-300 animate-fade-in-up animate-delay-600" data-v-91ceac94><div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary" data-v-91ceac94>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "i-heroicons-shield-check",
        class: "w-6 h-6"
      }, null, _parent));
      _push(`</div><h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2" data-v-91ceac94> Login aman </h3><p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed" data-v-91ceac94> Masuk dengan password atau Magic Link. Data transaksi hanya bisa diakses dari akun Anda sendiri. </p></div></div><div class="${ssrRenderClass([
        "hidden md:block w-full max-w-5xl rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden",
        unref(laptopMockupVisible) ? "animate-scale-in" : "opacity-0"
      ])}" data-v-91ceac94><div class="bg-gray-100 dark:bg-gray-900 p-3 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between" data-v-91ceac94><div class="flex space-x-2" aria-hidden="true" data-v-91ceac94><div class="w-3 h-3 rounded-full bg-red-400" data-v-91ceac94></div><div class="w-3 h-3 rounded-full bg-yellow-400" data-v-91ceac94></div><div class="w-3 h-3 rounded-full bg-green-400" data-v-91ceac94></div></div><span class="text-[11px] font-medium text-gray-400 dark:text-gray-500" data-v-91ceac94>Pratinjau dashboard FTracker</span></div><div class="bg-white dark:bg-gray-950 relative w-full h-auto" data-v-91ceac94><img${ssrRenderAttr("src", _imports_0)} alt="Pratinjau dashboard FTracker di laptop" loading="lazy" class="w-full h-auto" data-v-91ceac94></div></div><div class="${ssrRenderClass([
        "block md:hidden mt-6 w-72 rounded-[40px] border-8 border-gray-800 dark:border-gray-950 shadow-2xl overflow-hidden relative aspect-9/19 bg-white dark:bg-gray-900",
        unref(mobileMockupVisible) ? "animate-scale-in" : "opacity-0"
      ])}" data-v-91ceac94><div class="absolute top-2 left-1/2 transform -translate-x-1/2 w-28 h-5 bg-gray-800 dark:bg-gray-950 rounded-full z-20 flex items-center justify-center" aria-hidden="true" data-v-91ceac94><div class="w-12 h-1 bg-gray-700 rounded-full mr-2" data-v-91ceac94></div><div class="w-2 h-2 bg-gray-700 rounded-full" data-v-91ceac94></div></div><div class="w-full h-full pt-4 bg-gray-50 dark:bg-gray-950 overflow-y-auto no-scrollbar scroll-smooth" data-v-91ceac94><img${ssrRenderAttr("src", _imports_1)} alt="Pratinjau ringkasan FTracker di HP" loading="lazy" class="w-full object-cover object-top" data-v-91ceac94><img${ssrRenderAttr("src", _imports_2)} alt="Pratinjau grafik kategori FTracker di HP" loading="lazy" class="w-full object-cover object-top -mt-1" data-v-91ceac94><img${ssrRenderAttr("src", _imports_3)} alt="Pratinjau filter transaksi FTracker di HP" loading="lazy" class="w-full object-cover object-top" data-v-91ceac94><img${ssrRenderAttr("src", _imports_4)} alt="Pratinjau daftar transaksi FTracker di HP" loading="lazy" class="w-full object-cover object-top -mt-1" data-v-91ceac94></div></div><p class="w-full max-w-5xl mt-16 mb-4 text-center text-sm text-gray-500 dark:text-gray-400" data-v-91ceac94> Buat akun → catat pemasukan dan pengeluaran → pantau ringkasan dan unduh rekap. </p></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-91ceac94"]]);

export { index as default };
//# sourceMappingURL=index-CB5o4_bd.mjs.map
