import { memo, type ImgHTMLAttributes } from "react";

type OptimizedImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "loading"> & {
    priority?: boolean;
};

function OptimizedImageBase({ priority = false, decoding = "async", fetchPriority, ...props }: OptimizedImageProps) {
    return (
        <img
            {...props}
            loading={priority ? "eager" : "lazy"}
            decoding={decoding}
            fetchPriority={fetchPriority ?? (priority ? "high" : "auto")}
        />
    );
}

const OptimizedImage = memo(OptimizedImageBase);

export default OptimizedImage;
