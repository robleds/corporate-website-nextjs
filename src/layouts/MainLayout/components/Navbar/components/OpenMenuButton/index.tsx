import Button from "components/Button";
import Icon from "components/Icon";

interface OpenMenuButtonProps {
  onClick: () => void;
}

const OpenMenuButton = ({ onClick }: OpenMenuButtonProps) => {
  return (
    <Button
      color="white"
      onClick={onClick}
      paddingLeft="unset"
      borderRadius="50px"
      paddingRight="unset"
    >
      <Icon as="MdMenu" boxSize="34px" />
    </Button>
  );
};

export default OpenMenuButton;
