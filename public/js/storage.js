// 瀏覽器的儲存空間在無痕模式等情況可能不能用，失敗時當作沒有存過
export function load(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // 存不了沒關係，這次瀏覽仍然有效
  }
}
