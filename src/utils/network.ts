import {onUnmounted, ref} from "vue";
import axios, {type AxiosRequestConfig, type Canceler} from "axios";
import service from "../api/request.ts";

interface UseRequestOptions<T> extends AxiosRequestConfig {
    manual?: boolean;
    onSuccess?: (data: T) => void;
    onError?: (error: any) => void;
}

export function useRequest<T = any>(config: UseRequestOptions<T>) {
    const data = ref<T | null>(null);
    const loading = ref(false);
    const error = ref<any>(null);

    let cancel: Canceler | null = null;

    const fetchData = async () => {
        loading.value = true;
        error.value = null;

        try {
            const source = axios.CancelToken.source();
            cancel = source.cancel;

            const res = await service({
                cancelToken: source.cancel,
                ...config
            });

            data.value = res;
            config.onSuccess?.(res);
        } catch (error: any) {
            if(!axios.isCancel(error)) {
                error.value = error;
                config.onError?.(error);
            }
        } finally {
            loading.value = false;
        }
    }

    if(!config.manual) fetchData();

    onUnmounted(() => cancel?.());

    return {
        data,
        loading,
        error,
        refetch: fetchData,
    };
}
